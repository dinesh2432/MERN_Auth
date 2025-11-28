const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const userModel = require('../models/userModel')
const transporter = require('../config/nodemailer')
const crypto = require("crypto");


const register = async(req,res)=>{
    const {name,email,password} = req.body

    if(!name || !email || !password){
        return res.status(400).json({message:"data missing"})
    }
    try{
        const existingUser = await userModel.findOne({email})
        if(existingUser){
            return res.status(409).json({message:"User already exits"})
        }

        const hashedPassword = await bcrypt.hash(password,10)
        const user = new userModel({
            name,email,password:hashedPassword
        })
        await user.save();

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET_KEY,{expiresIn:'7d'})
        res.cookie('token',token,{
            httpOnly:true,
            secure:false,
            sameSite:"lax",
            maxAge: 7*24*60*60*1000 

        })

        const mailOptions={
            from:"ddk113311@gmail.com",
            to:email,
            subject:"REGISTRATION SUCCESSFULLY COMPLETED",
            text:`Welcome to my website. Your account has been created with email id:${email}`
        }
        await transporter.sendMail(mailOptions)
        
        return res.status(200).json({ message: "Registration successful" });
    }catch(err){
        return res.status(500).json({message:err.message})
    }
    
}



const login = async (req,res) =>{
    const {email,password}=req.body
    if( !email || !password){
        return res.status(400).json({message:"data missing"})
    }
    try{
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(400).json({message:"User not found! please register"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.status(401).json({message:"Password not match"})
        }
        const token = jwt.sign({id:user._id},process.env.JWT_SECRET_KEY,{expiresIn:'7d'})
        res.cookie('token',token,{
            httpOnly:true,
            secure:process.env.NODE_ENV ==='production',
            sameSite:process.env.NODE_ENV ==='production' ? 'none' : 'strict',
            maxAge: 7*24*60*60*1000 

        })
        return res.status(200).json({ message: "Login successful" });

    }catch(err){
        return res.status(500).json({message:err.message})
    }
}

const logout = async(req,res)=>{
    try{
        res.clearCookie('token',{
            httpOnly:true,
            secure:process.env.NODE_ENV ==='production',
            sameSite:process.env.NODE_ENV ==='production' ? 'none' : 'strict',
        })
        return res.status(200).json({message:"Logout successfully"})
    }catch(err){
        return res.status(500).json({message:err.message})
    }
}


const changePassOtpVerify = async(req,res)=>{
    const {email}=req.body
    
    if(!email){
        return res.status(400).json({message:"data missing"})
    }
    try{
        
        const user = await userModel.findOne({email})
        if(!user){
            return res.status(409).json({message:"Email id not exits! Please register"})
        }

        const resetToken = crypto.randomBytes(32).toString("hex")

        user.resetToken=resetToken
        user.resetTokenExpire= Date.now()+15*60*1000
        await user.save()

        const resetLink = `http://localhost:3001/reset-password/${resetToken}`

        const mailOptions={
            from:"ddk113311@gmail.com",
            to:email,
            subject:"Reset Password link",
            text:`Please click this link ${resetLink} to change your password!!`
        }
        await transporter.sendMail(mailOptions)
        return res.status(200).json({message:"mail sent success"})

    }catch(err){
        return res.status(500).json({message:err.message})
    }
}


const resetPassword = async(req,res)=>{
    const {token,password}=req.body

    if(!token || !password){
        return res.status(500).json({message:"Missing data"})
    }

    try{
        const user = await userModel.findOne({
            resetToken:token,
            resetTokenExpire: { $gt: Date.now() }
        })
        if(!user){
            return res.status(500).json({message:'invalid token or token expires'})
        }

        const hashPassword = await bcrypt.hash(password,10)

        user.password = hashPassword;
        user.resetToken=null;
        user.resetTokenExpire=null  
        await user.save()
        return res.status(200).json({message:"password changed successfully"})

    }catch(err){
        return res.status(500).json({message:err.message})
    }
}



const me = async(req,res,next)=>{
    try{
        const token = req.cookies.token

        if (!token){
            return res.status(401).json({message:"Session Expired"})
        }
        const decode = jwt.verify(token,process.env.JWT_SECRET_KEY)
        const findUser = await userModel.findById(decode.id).select('-password')
        if(!findUser){
            res.status(404).json({message:"User not found"})
        }
        req.user = findUser
        next()
    }catch(err){
        res.status(400).json({message:"Invalid Token"})
    }

}
module.exports={register,login,logout,changePassOtpVerify,resetPassword,me}