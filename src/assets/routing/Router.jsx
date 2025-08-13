import React from 'react'
import{ Route,Routes}from 'react-router-dom'
import MainLayout from '../../components/layout/MainLayout'
import Home from '../../pages/Home'
import Login from '../../pages/Login'
import Register from '../../pages/Register'

const Router = () => {
  return (
   <Routes>
    <Route path='/'element={<MainLayout/> }>
        <Route index element={<Home/>}/>
        <Route path='login'element={<Login/>}/>
        <Route path='register'element={<Register/>}/>
    </Route>
    </Routes>
   

    

  )
}

export default Router
