import { useState, useEffect } from 'react'
import './App.css'

import Form from './Form'
import DisplayWeather from './DisplayWeather'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

function App() {
  const [zipcode, setZipcode] = useState('')
  const [unit, setUnit] = useState('imperial')

  const [urlRequest, setUrlRequest] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [weather, setWeather] = useState(null)

  let content
  if (loading) {
    content = <p>Loading...</p>
  } else if (error) {
    content = <p>Error: {error}</p>
  } else if (!weather) {
    content = <p>Search for a city</p>
  } else {
    content = <DisplayWeather weather={weather} unit={unit} />
  }

  function handleSubmit() {
    const url = BASE_URL
      + "?zip=" + zipcode + ",us"
      + "&appid=" + API_KEY
      + "&units=" + unit

    setUrlRequest(url)
  }

  useEffect(() => {
    if (!urlRequest) return
    async function fetchWeather() {
      setLoading(true)
      setError(null)
      setWeather(null)

      try {
        const response = await fetch(urlRequest)
        const data = await response.json()

        if (data.cod !== 200) {
          setError(data.message)
          return
        }

        setWeather(data)

      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    fetchWeather()
  }, [urlRequest])

  return (
    <div className="App">
      <Form
        zipcode={zipcode}
        setZipcode={setZipcode}
        unit={unit}
        setUnit={setUnit}
        handleSubmit={handleSubmit}
      />

      {content}

    </div>
  )
}

export default App
