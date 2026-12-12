import WeatherDetails from './pages/WeatherDetails'
import Weather from './pages/Weather'
import NotFound from './pages/NotFound'
import { Route, Routes } from 'react-router-dom'
import './App.css'

function App() {
  return (
    <>
    <Routes>
      <Route  path='/' element={<Weather/>}/>
      <Route path='/meteo/:city' element={<WeatherDetails/> }/>
      <Route path='*' element={<NotFound />} /> 
    </Routes>
    </>
  )
}

export default App
