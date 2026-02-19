import { useState } from 'react'
import './App.css'
import API from './components/API/API'
import NavBar from './components/NavBar/NavBar'
import WeatherBox from './components/WeatherBox/WeatherBox'

function App() {
  const[weatherData, setWeaterData] = useState([]);

  return (
    <>
      <NavBar />
      <h1 className="main-heading">
        How’s the sky looking today?
      </h1>
      <API setWeaterData={setWeaterData}/>
      <WeatherBox weatherData={weatherData} />
    </>
  )
}

export default App
