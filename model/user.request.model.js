import mongoose from "mongoose";

const userRequestSchema = new mongoose.Schema(
  {
    
    name: {
      type: String,
      required: true,
    },
    
    email: {
      type: String,
      required: true,
    },
  
    phone: {
      type: String,
      required: false,
    },
   
    password: {
      type: String,
      required: false,
    },
    isVerified: {
      email: {
        type: Boolean,
        default: false,
      },
      phone: {
        type: Boolean,
        default: false,
      },
    },
    
    otp: {
      code: String,
      expiresAt: Date, 
    },
  },
  {
    timestamps: true, 
  },
);

const UserRequest = mongoose.model("UserRequest", userRequestSchema);

export default UserRequest;
