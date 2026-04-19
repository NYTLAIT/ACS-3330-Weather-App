import { useState } from 'react'
import './App.css'

import Form from './Form'

function App() {
  const [zipcode, setZipcode] = useState('')
  const [unit, setUnit] = useState('imperial')

  function handleSubmit() {
    console.log("Submitted:", zipcode, unit)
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
