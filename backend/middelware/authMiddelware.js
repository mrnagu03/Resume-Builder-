import User from '../models/usermodel.js';
import jwt from'jsonwebtoken';
 export const protect = async(req, res, next)=>{
 try{
    let token = req.headers.authorization;
    if(token && token,startsWith("Bearer")) {
        token = token.split(" ")[1];
        const decode = jwt.verify(token, process.env.JWT_SECRATE)
        req.user = await User.findById(decode.id).select('-password')
        next()
    }
    else{
        res.status(401).json({messege: "Not authorized, no token Found"})
    }
}catch(error){
      res.status(401).json({
        messege: "Token Failed",
        error: error.messege
      })
}
}
