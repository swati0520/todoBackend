import express from "express";
import {
  userLogin,
  userRegister,
  userLogout,
  userVerifyOtp,
  userResendOtp,
  forgotPassword,
  forgotPasswordVerifyOtp,
} from "../controller/user.controller.js";

const router = express.Router();

// Login route
router.post("/login", userLogin);

// Register route
router.post("/register", userRegister);

// Logout route
router.post("/logout", userLogout);

// OTP Verification route
router.post("/verify-otp", userVerifyOtp);

// Resend OTP route
router.post("/resend-otp", userResendOtp);

router.post("/forgot-password", forgotPassword);
router.post("/forgot-password/verify-otp", forgotPasswordVerifyOtp);

export default router;
