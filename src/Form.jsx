import './Form.css'

function Form({ zipcode, setZipcode, unit, setUnit, handleSubmit }) {
  return (
    <form className="Form" action={handleSubmit}>
      <label htmlFor="inputZipcode">
        zipcode:
        <input
          id='inputZipcode'
          className="inputZipcode"
          type="text"
          name='zipcode'
          placeholder="Enter zipcode"
          pattern="[0-9]{5}"
          value={zipcode}
          onChange={(e) => setZipcode(e.target.value)} />
      </label>

      <div className="inputUnits">
        <label htmlFor='inputImperialLabel'>
          <input
            id='inputUnitsImperial'
            className="inputUnitsImperial"
            type="radio"
            value="imperial"
            checked={unit === "imperial"}
            onChange={(e) => setUnit(e.target.value)}
          />
          imperial
        </label>
        <label htmlFor='inputMetricLabel'>
          <input
            id='inputUnitsMetric'
            className="inputUnitsMetric"
            type="radio"
            value="metric"
            checked={unit === "metric"}
            onChange={(e) => setUnit(e.target.value)}
          />
          metric
        </label>
      </div>

      <button
        className="inputSubmit"
        disabled={!/^\d{5}$/.test(zipcode)}>
        See weather!
      </button>

    </form>
  )
}

export default Form