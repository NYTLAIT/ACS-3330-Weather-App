import { useState } from 'react'
import './App.css'

import Form from './Form'

const API_KEY = System.getenv('VITE_OPENWEATHER_API_KEY')
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

function App() {
  const [zipcode, setZipcode] = useState('')
  const [unit, setUnit] = useState('imperial')

  const [urlRequest, setUrlRequest] = useState()
  const [data, setData] = useState(null)

  function handleSubmit() {
    const buildUrl = BASE_URL
      + "?zip=" + zipcode + ",us"
      + "&appid=" + API_KEY
      + "&units=" + unit

    setUrlRequest(fullURL)
  }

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
