import React, {useState,useEffect} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import gemini_img from '../assest/gemini_img.png'
import './Home.css'
const Dashboard = () => {
    const [email,setEmail]=useState("")
    const [name,setName]=useState("")
    const navigate = useNavigate()

    useEffect(()=>{
        axios.get("http://localhost:3000/api/auth/me",{withCredentials:true})
        .then((res)=>{setName(res.data.name),setEmail(res.data.email)})
        .catch((err)=>console.log(err.message))
    },[])
    const handleLogout = async () =>{
        try{
            let res = await axios.post("http://localhost:3000/api/auth/logout",{},{withCredentials:true})
            alert(res.data.message)
            navigate('/')
        }
        catch(err){
            alert(err.message)
        }
    }
    
  return (
    <div>
        <div className='inner1'>
            <h2>Dinesh.co</h2>
            <div className='inner11'>
                <button>{email?.[0]?.toUpperCase()}</button>
                <button onClick={handleLogout}>LOGOUT</button>
            </div>
        </div>
        <div className='inner2'>
            <img src={gemini_img} alt="robo_img" />
            <div className='inner3'>
              <p>Welcome {name.toUpperCase()}</p>
            </div>
            
        </div>

    </div>
  )
}

export default Dashboard