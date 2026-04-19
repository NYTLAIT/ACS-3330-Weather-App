import './DisplayWeather.css'

function DisplayWeather({ weather, unit }) {

  const tempUnit = unit === "imperial" ? "°F" : "°C";
  const speedUnit = unit === "imperial" ? "mph" : "m/s";

  return (
    <div className="DisplayWeather">

      <h2 className="cityName">
        {weather.name}
      </h2>

      <h1 className='weatherTemp'>
        {Math.round(weather.main.temp)}{tempUnit}
      </h1>

      <p className="weatherDescription">
        {weather.weather[0].description}
      </p>

      <p className='weatherFeelsLike'>
        Feels like: {Math.round(weather.main.feels_like)}{tempUnit}
      </p>

      <div className="weatherDetails">
        <p>Humidity: {weather.main.humidity}%</p>
        <p>Wind: {weather.wind.speed} {speedUnit}</p>
      </div>

    </div>
  );
}

export default DisplayWeather;