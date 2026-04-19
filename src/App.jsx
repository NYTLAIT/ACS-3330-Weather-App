import { useState, useEffect } from 'react'
import './App.css'

import Form from './Form'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

function App() {
  const [zipcode, setZipcode] = useState('')
  const [unit, setUnit] = useState('imperial')

  const [urlRequest, setUrlRequest] = useState(null)
  const [data, setData] = useState(null)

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
        const response = await fetch(urlRequest)
        const result = await response.json()
        console.log(result)
        setData(result)
      } catch (error) {
        console.log(error)
      } finally {
        console.log()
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

    </div>
  )
}

export default App
