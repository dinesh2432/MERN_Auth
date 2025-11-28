import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ResetPassword = () => {
  const { token } = useParams(); // get token from URL
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleResetPassword = async (token,password) => {

    const passwordRegex =/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&])[A-Za-z\d@$!%*#?&]{8,16}$/;
    if(!passwordRegex.test(password)){
      alert("Password must include uppercase, lowercase, number, and special character.")
      return 
    } 
    try {
      const res = await axios.post(
        'http://localhost:3000/api/auth/reset-password',
        { token, password },
        { withCredentials: true, headers: { 'Content-Type': 'application/json' } }
      );
      alert(res.data.message);
      navigate('/login'); 
    } catch (err) {
      alert(err.response?.data?.message || 'Something went wrong!');
    }
  };

  return (
    <div className='reset_password'>
      <div className='reset_password1'>
        <h2>Reset Password</h2>
        <input
          type="password"
          placeholder="Enter new password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={()=>handleResetPassword(token,password)}>Reset Password</button>
      </div>
    </div>
  );
};

export default ResetPassword;
