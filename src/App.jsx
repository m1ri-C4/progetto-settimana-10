import { useState } from 'react'
import WeatherDetails from './pages/WeatherDetails'
import Weather from './pages/Weather'
import { Route, Routes } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
    <Routes>
      <Route  path='/' element={<Weather/>}/>
      <Route path="/meteo/:city" element={<WeatherDetails/> }/>
    </Routes>
    </>
  )
}

export default App
