import React from 'react'
import { useUserData } from './context/UserContext'
import {Navigate, Outlet} from 'react-router-dom'

 const ProtectedRoute = () => {
   const {username}= useUserData()
  return username? <Outlet/>: <Navigate to={'/login'} />
}

export default ProtectedRoute