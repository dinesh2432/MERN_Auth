import React, { useState, useEffect } from "react";
import {Link, Route } from "react-router-dom";
import {useNavigate} from 'react-router-dom'
import "./Home.css";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate()


  const handleLogin = async(email,password)=>{
    try{
      const res = await axios.post("http://localhost:3000/api/auth/login",{email,password},{withCredentials:true,headers: { "Content-Type": "application/json" }})
      alert(res.data.message)
      if(res.status == 200){
        navigate('/dashboard')
      }
    }catch(err){
      alert(err.response?.data?.message || "Please enter the data correctly!!")
    } 
  }



  const handlePassOtp =() =>{
    navigate('/email-verify')
  }


  return (
    <div className="login_inner">
      <div className="login_inner0">
        <h1>LOGIN</h1>
        <div className="login_inner1">
          <input type="text" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="enter your email.."/>
          <br />
          <input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="enter your password.."/>
          <p onClick={handlePassOtp}>Forget Password</p>
          <button onClick={()=>handleLogin(email,password)}>LOGIN</button>
          <hr />
        </div>
        <div className="login_inner2">
          <h4>
            Don't have an account? <span><Link to="/signin">Register here</Link></span>
          </h4>
        </div>
      </div>
    </div>
  );
};

export default Login;
