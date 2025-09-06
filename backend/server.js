import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { connectDB } from './config/db.js'
import userRouts from './routes/userRouts.js'



const app = express()

app.use(cors());

// connect DB
connectDB();

// Middleware

app.use(express.json());

app.use('/api/auth',userRouts)
//routes
app.get("/",(req, res)=>{
    res.send("Congrajulations...!");
})
app.listen(4000,()=>{
    console.log("Server is started in localhost:4000");
});