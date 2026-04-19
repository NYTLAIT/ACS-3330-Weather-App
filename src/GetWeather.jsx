import { useEffect } from "react";

function GetWeather({ urlRequest }) {
  useEffect(() => {
    async function FetchWeather() {
      try {
        const response = await fetch()
        const data = await response.json()
      } catch (error) {
        console.log(error)
      } finally {
        console.log(data)
      }
    }
  })
}

export default GetWeather