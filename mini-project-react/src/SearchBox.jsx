import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { circularProgressClasses } from '@mui/material/CircularProgress';

const SearchBox = ({updateInfo}) => {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false)
    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "7fd9faa500a78eccdca66086ff86e5cb";

    let getWeatherInfo = async ()=>{
        try {
            let res = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
            let jsonRes = await res.json();
            console.log(jsonRes);

            let result = {
                city, city,
                temp: jsonRes.main.temp,
                tempMin: jsonRes.main.temp_min,
                tempMax: jsonRes.main.temp_max,
                humidity: jsonRes.main.humidity,
                feels_like: jsonRes.main.feels_like,
                weather: jsonRes.weather[0].description,
            }
            console.log(result);
            return result;
        
            } catch(error) {
                throw error;
            }
        }
    
    let handleChange = (e) =>{
        setCity(e.target.value);
    }

    let handleSubmit = async (e)=>{
        try {
            e.preventDefault();
            console.log(city);
            let NewInfo = await getWeatherInfo();
            updateInfo(NewInfo)
            setCity("");
        } catch (error) {
            setError(true)
        }
    }

  return (
    <div className='search-box'>
      <form action="" onSubmit={handleSubmit}>
        <TextField id="city" label="City Name" variant="outlined" value={city} onChange={handleChange} required/>
        <br /><br />
        <Button variant="contained" type="submit">Search</Button>
        {error && <p style={{color: "red"}}>No Such place Exists!</p>}
      </form>
    </div>
  )
}

export default SearchBox