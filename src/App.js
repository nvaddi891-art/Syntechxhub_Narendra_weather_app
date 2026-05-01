import React,{useState} from"react";
import SearchBar from"./components/SearchBar";
import WeatherCard from"./components/WeatherCard";
import "./App.css";

function App(){
  const[weather,setWeather]=useState(null);
  const[error,setError]=useState("");
  const[loading,setloading]=useState(false);
  const API_KEY="c1c7c0a361a32fd282fa001b6b5c2668";
  const fetchWeather=async(city)=>{
    try{
      setloading(true);
      setError("");
      const response=await fetch(
       `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      if (!response.ok){
        throw new Error("city not found");
      }
      const data=await response.json();
      setWeather(data);
    }
    catch(err){
      setError(err.message);
      setWeather(null);
    }finally{
      setloading(false);
    }
  };
  return(
    <div className="app">
      <h1>Weather App</h1>
      <SearchBar onSearch={fetchWeather}/>
      {loading &&<p>Loading...</p>}
      {error&&<p className="error">{error}</p>}
      {weather && <WeatherCard data={weather}/>}
    </div>
  );
}
export default App;