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
      try {
        setLoading(true)
        setError(false)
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

      {error && <h2>Error: {error}</h2>}
      {weather && <DisplayWeather weather={weather} unit={unit} />}
    </div>
  )
}

export default App
