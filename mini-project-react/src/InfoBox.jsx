import React from 'react'
import './InfoBox.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';

const InfoBox = ({info}) => {
    const INIT_URL = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTauwBaV3caFqwDGH1WWEEoKphYtRrnGiKRug&s";

    const Hot_URL = "https://www.shutterstock.com/image-photo/hot-temperaturethermometer-on-yellow-sky-260nw-2180966313.jpg";
    const Cold_URL = "https://media.istockphoto.com/id/868098786/photo/thermometer-on-snow-shows-low-temperatures-zero-low-temperatures-in-degrees-celsius-and.jpg?s=612x612&w=0&k=20&c=jOZH4RSlX29thO6GNlvTUlYKUo_DK4xVxvXUTK7Jw5s=";
    const Rain_URL = "https://media.istockphoto.com/id/1257951336/photo/transparent-umbrella-under-rain-against-water-drops-splash-background-rainy-weather-concept.jpg?s=612x612&w=0&k=20&c=lNvbIw1wReb-owe7_rMgW8lZz1zElqs5BOY1AZhyRXs=";

  return (
    <div className='InfoBox'>
       <div className='cardContainer'>
        <Card sx={{ maxWidth: 345 }}>
        <CardMedia
            sx={{ height: 140 }}
            image={
                info.humidity > 80 
                ? Rain_URL
                :info.temp > 15
                ? Hot_URL
                : Cold_URL
            }
            title="green iguana"
        />
        <CardContent>
            <Typography gutterBottom variant="h5" component="div">
            {info.city}&nbsp;{
                info.humidity > 80 
                ? <ThunderstormIcon />
                : info.temp > 15
                ? <SunnyIcon />
                : <AcUnitIcon />
            }
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
            <p>Temperature = {info.temp}&deg;C</p>
            <p>Humidity = {info.humidity}&deg;C</p>
            <p>Temp Min = {info.tempMin}&deg;C</p>
            <p>Temp Max = {info.tempMax}&deg;C</p>
            <p>The weather can be described as <b><i>{info.weather}</i></b> feels like {info.feels_like}&deg;C</p>
            </Typography>
        </CardContent>
        </Card>
       </div>
    </div>
  )
}

export default InfoBox
