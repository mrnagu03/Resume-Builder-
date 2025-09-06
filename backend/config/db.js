import mongoose from "mongoose";
export const connectDB= async ()=>{
    await mongoose.connect('mongodb+srv://nimburenagaraj:Resume123@cluster0.uf1tqtu.mongodb.net/RESUME')
    .then(()=>{
        console.log("DB is conected");
    })
    
}