import React from 'react'
import {Link, useParams, useSearchParams} from 'react-router-dom'
import {Alert, Button, List, ListItem} from '@mui/material'
import {Bookmark, ArrowLeft, Wind, Droplet, Cloud, CloudFog, CloudRain, CloudLightning, Sun, CloudSun, Snowflake} from 'lucide-react'
import {weatherUrl, useApi} from './api'
import {Feedback} from './Cities'

function condition(code) {
  if (code == null) return ['Unknown', Cloud]
  if (code === 0) return ['Clear', Sun]
  if (code <= 2) return [code === 1 ? 'Mostly clear' : 'Partly cloudy', CloudSun]
  if (code === 3) return ['Overcast', Cloud]
  if (code <= 48) return ['Fog', CloudFog]
  if (code <= 57) return ['Drizzle', CloudRain]
  if (code >= 95) return ['Thunderstorm', CloudLightning]
  if ((code >= 71 && code <= 77) || code >= 85) return ['Snow', Snowflake]
  return ['Rain', CloudRain]
}

function value(number, unit) {
  return number == null ? '–' : Math.round(number) + unit
}

function Week({daily}) {
  return <List disablePadding className="panel">
    {daily.time.map((date,i) => {
      const day = new Date(date+'T12:00:00').toLocaleDateString('en-CA',{weekday:'short',day:'numeric'})
      const [label, Icon] = condition(daily.weather_code[i])
      return <ListItem key={date} className="day">
        <b>{i===0 ? 'Today' : day}</b>
        <Icon size={20} aria-label={label} role="img"/>
        <span><Droplet size={13}/>{value(daily.precipitation_probability_max[i],'%')}</span>
        <b>{value(daily.temperature_2m_max[i],'°')}</b>
        <div>{value(daily.temperature_2m_min[i],'°')}</div>
      </ListItem>
    })}
  </List>
}

export default function Forecast({saved, toggleCity}) {
  const {id} = useParams()
  const [params] = useSearchParams()
  const city = {...Object.fromEntries(params), id}
  const active = saved.some(item => item.id === id)
  const request = useApi(weatherUrl(Number(city.lat), Number(city.lon)))
  const now = request.data?.current
  const daily = request.data?.daily
  const [label, Icon] = condition(now?.weather_code)
  return <>
    <div className="actions">
      <Button component={Link} to="/" startIcon={<ArrowLeft/>}>Explore cities</Button>
      <Button variant="outlined" aria-pressed={active} onClick={() => toggleCity(city)}
        startIcon={<Bookmark fill={active?'currentColor':'none'}/>}>{active?'Saved':'Save'}</Button>
    </div>
    <Feedback request={request}>
      {now && daily?.time?.length ? <>
        <section className="hero weather">
          <h1>{city.name}</h1>{city.region}
          <strong>{value(now.temperature_2m,'°C')}</strong>
          <b><Icon size={22}/> {label}</b>
        </section>
        <div className="metrics">
          <Wind size={18}/> {value(now.wind_speed_10m,' km/h')}
          <Droplet size={17}/> {value(now.relative_humidity_2m,'%')} humidity
        </div>
        <h2>7-day forecast</h2>
        <div className="legend">Precipitation chance · High / Low (°C)</div>
        <Week daily={daily}/>
      </> : <Alert severity="info">Forecast unavailable for this city.</Alert>}
    </Feedback>
  </>
}
