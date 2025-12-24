import React from 'react'
import {createBrowserRouter, RouterProvider } from 'react-router-dom'

import WeatherApp from './components/weather-app/WeatherApp'
const appRouter = createBrowserRouter([{

},
{
   path:'/',
  element: <WeatherApp />
},

])

const App = () => {
  return (
    
    <div className='flex justify-center min-w-[80%] '>
      <RouterProvider router = {appRouter} />
    </div>
  )
}

export default App