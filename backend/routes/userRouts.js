import express from 'express';
import { getUserProfile, loginUser, registerUser } from '../controlers/userControler.js'
import { protect } from '../middelware/authMiddelware.js';


const userRouter = express.Router();
userRouter.post("/register", registerUser)
userRouter.post("/login", loginUser)
//protected routes
userRouter.get("/profile", protect, getUserProfile)
export default userRouter


