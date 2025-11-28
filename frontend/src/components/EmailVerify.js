import React, { useState, useEffect } from "react";
import {useNavigate} from 'react-router-dom'
import { Link } from "react-router-dom";
import "./Home.css";
import axios from "axios";

const EmailVerify = () => {
    const [email, setEmail] = useState("");
    const navigate = useNavigate()
    const handlechangePassOtpVerify = async(email) =>{
        try{
            const res = await axios.post("http://localhost:3000/api/auth/email-validate",{email},{withCredentials:true,headers: { "Content-Type": "application/json" }})
            alert(res.data.message)
        }catch(err){
            alert(err.response?.data?.message || "Please enter the data correctly!!")
        }
    }
  return (
    <div className="email_verify_inner">
        <div className="email_verify_inner1">
            <h1>VERIFY EMAIL</h1>    
            <input type="text" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="enter your email.."/>
            <br />
        <button onClick={()=>handlechangePassOtpVerify(email)}>SEND OTP</button>
        </div>
    </div>
  )
}

export default EmailVerify