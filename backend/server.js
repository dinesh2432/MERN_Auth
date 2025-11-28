const express=require('express')
const path = require('path')
const app=express()
const cookieParser = require('cookie-parser'); 
const PORT = 3000
const cors=require('cors');
const connectDb = require('./config/mongodb');
const { configDotenv } = require('dotenv');
const authrouter = require('./routers/authRoutes');

configDotenv()

//build in middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(cors({
    origin: 'http://localhost:3001',  
    credentials: true                 
}));

app.get("/",(req,res)=>{
    res.send("hello everyone")
})
app.use('/api/auth',authrouter)

connectDb()

app.listen(PORT,()=>{
    console.log("Server running on the port 3000")
})