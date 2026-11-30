import React, { useState } from 'react'
import { useUserData } from '../context/UserContext'
import { useNavigate } from 'react-router-dom'

const LoginForm = () => {

    const {userLogin}=useUserData()
    const navigate= useNavigate()
    // const [username,setUsername]=useState('')
    // const [password,setPassword]=useState('')
    const [userdata,setUserdata]=useState({
        username:'',
        password:''
    })

    function handleChange(e){
        const {name,value}=e.target 
        // console.log(name,value)
        setUserdata((data)=>({
            ...data,
            [name]:value
        }))
    }
    function hanldeSubmit(e){
        e.preventDefault()
        if(userLogin(userdata)){
            setUserdata({username:'',password:''})
            navigate('/dashboard')
        }else{
            alert('login failed')
        }
    }
   

    
    return (
        <div>
            <form onSubmit={hanldeSubmit}>
                <input type="text" name='username' placeholder='enter username' onChange={handleChange} /> <br />
                <input type="text" name='password' placeholder='enter password' onChange={handleChange} /> <br />
                <button>Login</button>
            </form>
        </div>
    )
}

export default LoginForm