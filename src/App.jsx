import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Landing from './Pages/Landing'
import { Routes ,Route } from 'react-router-dom'
import Login from './Pages/Login'
// import Dashboard from './Pages/Dashboard'



function App() {
  

  return (
    <>
    <Routes>
       <Route path="/login" element={<Login />} />
       {/* <Route path = "/Dashboard" element = {<Dashboard/>}/> */}
       <Route path="/" element={<Landing />} />
       </Routes>

    </>
  )
}

export default App
