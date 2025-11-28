const express = require('express')
const { register, login, logout, changePassOtpVerify, resetPassword, me } = require('../controllers/authController')
const authrouter = express.Router()


authrouter.post('/register',register)
authrouter.post('/login',login)
authrouter.post('/logout',logout)
authrouter.post('/email-validate',changePassOtpVerify)
authrouter.post('/reset-password',resetPassword)
authrouter.get('/me',me,(req,res)=>{
    res.status(200).json({
        name: req.user.name,
        email: req.user.email
    })
})


module.exports=authrouter
