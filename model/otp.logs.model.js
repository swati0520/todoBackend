import mongoose from "mongoose";

const otpLogSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },
    isVerified: {
      type: Boolean,
      default: false,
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

const OTPLog = mongoose.model("OTPLog", otpLogSchema);

export default OTPLog;
