import React, { useState, useEffect } from "react";
import {useNavigate} from 'react-router-dom'
import { Link } from "react-router-dom";
import "./Home.css";
import axios from "axios";

const Signin = () => {
  const [name,setName]=useState("")
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()


  const handleSignin = async(name,email,password)=>{
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,16}$/;

    if(!emailRegex.test(email)){
      alert("enter valid email")
      return
    } 
    if(!passwordRegex.test(password)){
      alert("Password must include uppercase, lowercase, number, and special character.")
      return 
    } 

    try{
      const res = await axios.post("http://localhost:3000/api/auth/register",{name,email,password},{withCredentials:true, headers:{"Content-Type":"application/json"}})
      alert(res.data.message)
      if(res.status==200){
        navigate('/dashboard')
      }
    }catch(err){
      alert(err.response?.data?.message || err.message)
    }
  }


  return (
    <div className="signin_inner">
      <div className="signin_inner0">
        <h1>SIGNIN</h1>
        <div className="signin_inner1">
          <input type="text" name="name" id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="enter your name.."/>
          <br />
          <input type="text" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="enter your email.."/>
          <br />
          <input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="enter your password.."/>
          <button onClick={()=>handleSignin(name,email,password)}>SIGNIN</button>
          <hr />
        </div>
        <div className="signin_inner2">
          <h4>
            Already have an account? <span><Link to="/login">Login here</Link></span>
          </h4>
        </div>
      </div>
    </div>
  )
}

export default Signin