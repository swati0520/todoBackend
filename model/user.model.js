import mongoose from "mongoose";

// User schema for authentication
const userSchema = new mongoose.Schema(
  {
   
    name: {
      type: String,
      required: true,
    },
    
    email: {
      type: String,
      required: true,
      unique: true,
    },
   
    phone: {
      type: String,
      required: false,
    },
    
    password: {
      type: String,
      required: false,
    },
    
    provider: {
      type: String,
      default: "local",
    },
    
    profilePicture: {
      type: String,
    },
   
    googleId: {
      type: String,
      unique: true,
      sparse: true,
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
    
    twoFactor: {
      enabled: {
        type: Boolean,
        default: false,
      },
      secret: {
        type: String,
      },
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    
    refreshTokens: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true, 
  },
);


const User = mongoose.model("User", userSchema);

export default User;
