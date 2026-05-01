import React from "react"
function WeatherCard({data}){
    if(!data)return null;
    return(
        <div className="weather-card">
            <h2>{data.name}</h2>
            <h3>{data.main.temp} °C</h3>
            <p>{data.weather[0].description}</p>
            <p>Humidity:{data.main.humidity}%</p>
            <p>Wind Speed:{data.wind.speed} m/s</p>

</div>

    );
}
export default WeatherCard;