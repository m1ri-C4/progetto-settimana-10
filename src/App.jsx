import { useState } from 'react'
import WeatherDetails from './pages/WeatherDetails'
import Weather from './pages/Weather'
import NotFound from './pages/NotFound'
import { Route, Routes } from 'react-router-dom'
import './App.css'

function App() {
  const [query, setQuery] = useState('');
  return (
    <>
    <Routes>
      <Route  path='/' element={<Weather/>}/>
      <Route path='/meteo/:city' element={<WeatherDetails query={query} /> }/>
      <Route path='*' element={<NotFound />} /> 
    </Routes>
    </>
  )
}

export default App
