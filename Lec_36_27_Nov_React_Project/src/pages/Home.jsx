import React from 'react'
import { useUserData } from '../context/UserContext'

export const Home = () => {
  let {username}=useUserData()
 
  return (
    <div>HomePage {username}</div>
  )
}
