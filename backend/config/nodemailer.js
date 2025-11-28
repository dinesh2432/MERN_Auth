const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    
    service:"gmail",
    auth:{
        user:"ddk113311@gmail.com",
        pass:"ctxs nakg nmlg nmje"
    }
})


module.exports=transporter;