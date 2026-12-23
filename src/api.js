import { useEffect, useState } from 'react'

export function cityUrl(query) {
  return 'https://geocoding-api.open-meteo.com/v1/search?name=' +
    encodeURIComponent(query) + '&count=5'
}

export function weatherUrl(lat, lon) {
  return 'https://api.open-meteo.com/v1/forecast?latitude=' + lat +
    '&longitude=' + lon +
    '&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto'
}

// Cancel the previous request when the search or screen changes.
export function useApi(url) {
  const [result, setResult] = useState({})
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort('timeout'), 15000)
    async function load() {
      setResult({})
      try {
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error('Request failed')
        const data = await response.json()
        if (!controller.signal.aborted) setResult({ url, data })
      } catch {
        if (controller.signal.reason !== 'cancel') setResult({ url, error: true })
      } finally {
        clearTimeout(timer)
      }
    }
    load()
    return () => {
      clearTimeout(timer)
      controller.abort('cancel')
    }
  }, [url, attempt])

  return {
    loading: result.url !== url,
    data: result.url === url ? result.data : null,
    error: result.error,
    retry: () => setAttempt(attempt + 1)
  }
}
