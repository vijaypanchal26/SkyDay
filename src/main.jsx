import React, {useState, useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {HashRouter, Routes, Route, Link, useLocation} from 'react-router-dom'
import {AppBar, Toolbar, Button, ThemeProvider, createTheme, CssBaseline, Container, Alert} from '@mui/material'
import {Bookmark, Search, CloudSun} from 'lucide-react'
import {Explore, Saved} from './Cities'
import Forecast from './Forecast'
import './style.css'

const theme = createTheme({
  palette: {
    primary: {main:'#103d41'},
    background: {default:'#f5f8f6'},
    text: {primary:'#12383b', secondary:'#51696b'}
  },
  typography: {fontFamily:'Arial, sans-serif', button:{textTransform:'none', fontWeight:700}},
  shape:{borderRadius:16},
  components:{MuiButton:{styleOverrides:{root:{minHeight:44}}}}
})

function App() {
  const {pathname} = useLocation()
  const [saved, setSaved] = useState(() => {
    try {
      const cities = JSON.parse(localStorage.getItem('skyday'))
      return Array.isArray(cities) ? cities : []
    } catch { return [] }
  })
  const [warning, setWarning] = useState(false)
  const [online, setOnline] = useState(navigator.onLine)

  useEffect(() => {
    function update() { setOnline(navigator.onLine) }
    window.addEventListener('online', update)
    window.addEventListener('offline', update)
    return () => {
      window.removeEventListener('online', update)
      window.removeEventListener('offline', update)
    }
  }, [])

  function toggleCity(city) {
    const exists = saved.some(item => item.id === city.id)
    const next = exists ? saved.filter(item => item.id !== city.id) : [...saved, city]
    setSaved(next)
    try {
      localStorage.setItem('skyday', JSON.stringify(next))
      setWarning(false)
    } catch { setWarning(true) }
  }

  return <>
    <AppBar position="static" elevation={0}>
      <Toolbar className="bar">
        <Link to="/" className="brand"><CloudSun color="#ffda88" size={29}/>SkyDay</Link>
        <Button color="inherit" component={Link} to="/" startIcon={<Search/>}
          aria-current={pathname==='/'?'page':undefined}>Explore</Button>
        <Button color="inherit" component={Link} to="/saved" startIcon={<Bookmark/>}
          aria-current={pathname==='/saved'?'page':undefined}>Saved</Button>
      </Toolbar>
    </AppBar>
    <Container component="main" maxWidth={false} style={{maxWidth:680}}>
      {!online && <Alert severity="info">Offline. Saved names are available. Reconnect for live data.</Alert>}
      {warning && <Alert severity="warning">Storage unavailable. Changes last for this session only.</Alert>}
      <Routes>
        <Route path="/" element={<Explore/>}/>
        <Route path="/city/:id" element={<Forecast saved={saved} toggleCity={toggleCity}/>}/>
        <Route path="/saved" element={<Saved saved={saved} toggleCity={toggleCity}/>}/>
        <Route path="*" element={<Link to="/">City not found. Return to Explore</Link>}/>
      </Routes>
      <footer>Weather and city data by <a href="https://open-meteo.com/">Open-Meteo</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></footer>
    </Container>
  </>
}

createRoot(document.getElementById('root')).render(
  <ThemeProvider theme={theme}><CssBaseline/><HashRouter><App/></HashRouter></ThemeProvider>
)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
}
