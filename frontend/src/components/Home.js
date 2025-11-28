import React, {useState,useEffect} from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
import gemini_img from '../assest/gemini_img.png'
import './Home.css'
const Home = () => {
    const [message,setMessage]=useState("")
    const navigate = useNavigate()


    const handleLogin = (e) =>{
        e.preventDefault();
        navigate('/login')
    }
    useEffect(()=>{
        axios.get("http://localhost:3000/")
        .then((res)=>{
            setMessage(res.data)
        })
        .catch((err)=>{
            console.log(err.message)
        })
    },[])
  return (
    <div>
        <div className='inner1'>
            <h2>Dinesh.co</h2>
            <button onClick={handleLogin}>LOGIN</button>

        </div>
        <div className='inner2'>
            <img src={gemini_img} alt="robo_img" />
            <div className='inner3'>
            <p>Let the learning begins and gain more knowledge in new gen technologies...</p>
            </div>
            <button onClick={handleLogin}>GET STARTED</button>
        </div>

    </div>
  )
}

export default Home