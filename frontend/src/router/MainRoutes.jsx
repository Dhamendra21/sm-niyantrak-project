import React from 'react'
import Home from "../pages/Home"
import {Route, Routes}  from "react-router-dom"
import RegisterPage from '../pages/Authentication/RegisterPage'

import LoginPage from '../pages/Authentication/LoginPage'
const MainRoutes = () => {
  return (
    <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/register" element={<RegisterPage/>} />
        <Route path="/login" element={<LoginPage/>} />
    </Routes>
  )
}

export default MainRoutes