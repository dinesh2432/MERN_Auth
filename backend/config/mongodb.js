const mongoose = require('mongoose')

const connectDb=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Mongodb connected")
    }catch(err){
        console.log(err.message)
    }
}
module.exports=connectDb