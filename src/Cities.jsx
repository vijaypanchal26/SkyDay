import React, {useState} from 'react'
import {Link, useSearchParams} from 'react-router-dom'
import {Alert, Button, CircularProgress, IconButton, List, ListItem, ListItemButton, ListItemText, TextField} from '@mui/material'
import {Search, MapPin, ChevronRight, Trash2} from 'lucide-react'
import {cityUrl, useApi} from './api'

export function Feedback({request, children}) {
  if (request.loading) return <p role="status"><CircularProgress size={18}/> Loading…</p>
  if (request.error) return <Alert severity="error" action={<Button onClick={request.retry}>Retry</Button>}>
    Couldn’t load data. Check your connection.
  </Alert>
  return children
}

function CityList({cities, remove}) {
  return <List disablePadding className="panel">
    {cities.map(city => {
      const params = new URLSearchParams(city)
      return <ListItem key={city.id} disablePadding secondaryAction={remove &&
        <IconButton aria-label={'Remove '+city.name} onClick={() => remove(city)}><Trash2 size={20}/></IconButton>}>
        <ListItemButton component={Link} to={'/city/'+city.id+'?'+params}>
          <span className="pin"><MapPin size={20}/></span>
          <ListItemText primary={city.name} secondary={city.region}/>
          {!remove && <ChevronRight size={19}/>}
        </ListItemButton>
      </ListItem>
    })}
  </List>
}

export function Explore() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || 'Montreal'
  const [input, setInput] = useState('')
  const [message, setMessage] = useState('')
  const request = useApi(cityUrl(query))
  const cities = (request.data?.results || []).map(item => ({
    id: String(item.id), name: item.name, lat: item.latitude, lon: item.longitude,
    region: [item.admin2, item.admin1, item.country].filter((part, i, all) =>
      part && part !== item.name && all.indexOf(part) === i
    ).join(", ")
  }))

  function search(event) {
    event.preventDefault()
    if (input.trim().length < 2) {
      setMessage('Enter at least 2 characters.')
      return
    }
    if (input.trim() === query) request.retry()
    else setParams({q:input.trim()})
    setInput('')
  }

  return <>
    <section className="hero">
      <small>WEATHER EXPLORER</small>
      <h1>Find a city</h1>
    </section>
    <form onSubmit={search}>
      <TextField fullWidth label="Search by city" type="search" value={input}
        error={!!message} helperText={message}
        onChange={event => {setInput(event.target.value); setMessage('')}}/>
      <Button type="submit" variant="contained" aria-label="Search" disableElevation><Search/></Button>
    </form>
    <h2>Results for “{query}”</h2>
    <Feedback request={request}>
      {cities.length ? <CityList cities={cities}/> : <Alert severity="info">No cities found. Try another spelling.</Alert>}
    </Feedback>
  </>
}

export function Saved({saved, toggleCity}) {
  return <>
    <section className="hero"><small>YOUR PLACES</small><h1>Saved cities</h1></section>
    <h2>{saved.length} saved {saved.length === 1 ? 'city' : 'cities'}</h2>
    {saved.length ? <CityList cities={saved} remove={toggleCity}/> :
      <><p>Open a forecast and tap Save to keep a city here.</p>
      <Button component={Link} to="/" variant="contained">Explore cities</Button></>}
  </>
}
