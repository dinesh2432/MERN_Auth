const mongoose = require("mongoose");


const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    resetToken:{
      type:String,
      default:null
    },
    resetTokenExpire:{
      type:Number,
      default:null
    }
  },
  {
    timestamps: true,
  }
);

const userModel = mongoose.model.User || mongoose.model("User", userSchema);

module.exports = userModel;
