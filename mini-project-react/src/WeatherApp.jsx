import React, { useState } from 'react'
import SearchBox from './SearchBox'
import InfoBox from './InfoBox'

const WeatherApp = () => {
    let [weatherInfo, setWeatherInfo] = useState({
        city: "ludhiana",
        weather: "clear sky",
        feels_like: 39.45,
        humidity: 20,
        temp: 40.05,
        tempMax: 40.05,
        tempMin: 40.05,
    });

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo)
    }
  return (
    <div style={{textAlign: "center"}}>
      <h2>Weather App By Sigma</h2>
      <SearchBox updateInfo={updateInfo}/>
      <InfoBox info={weatherInfo}/>
    </div>
  )
}

export default WeatherApp
