import User from '../models/usermodel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken';
// generate tokken
const generateToken = (userId)=>{
    return jwt.sign({id: userId}, process.env.JWT_SECRATE,{expiresIn:'7d'})
}


export const registerUser =async(req, res)=>{
    try{
          const {name, email, password} = req.body;
          //check user exist
          const userExist = await User.findOne({email})
          if(userExist){
            return res.status(400).json({message: "User allredy exists"});
          }
          if(password.length<8){
            return res.status(400).json({success:false, message: "Password is weak it most be at leats 8 charechater"});
          }
          //Hashing
          const salt = await bcrypt.genSalt(10);
          const hasedPassword = await bcrypt.hash(password, salt);
          // create User
          const newUser = await User.create({
            name,
            email,
            password: hasedPassword

          })
          res.status(201).json({
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            token: generateToken(newUser._id)
          })
    }
    catch(error){
      res.status(500).json({
        message:"Server Error",
        error: error.message
      })
    }
}
// login function
export const loginUser = async (req, res)=>{
    try {
        const { email, password} = req.body
        const user = await bcrypt.findOne({email})
        if(!user){
            return res.status(500).json({message:"Invalid email or password"})
        }
        // Compare Password 
        const ismatch =  await bcrypt.compare(password, user.password)
        if(!ismatch){
                 return res.status(500).json({message:"Invalid email or password"})
        }
         res.status(201).json({
            _id: newUser_id,
            name: newUser.name,
            email: newUser.email,
            token: generateToken(newUser._id)
          })

    }
    catch (error){
    res.status(500).json({
        message:"Server Error",
        error: error.message
      })
    }
}

// get user function
export const getUserProfile = async(req,res)=>{
    try{
   const user = await User.findById((req.user.id).select("-password"))
   if(!user){
    return res.status(404).json({message: "User Not found"})
   }
   res.json(user)

    }catch(error){
   res.status(500).json({
        message:"Server Error",
        error: error.message
      })
    }
}