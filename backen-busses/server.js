import express from 'express'
import dotenv from 'dotenv'
import connectDB from './database/db.js';
import cookieParser from 'cookie-parser';
import cors from 'cors'
import userRoute from './routes/user.js';
import busRoutes from "./routes/bus.routes.js";

dotenv.config()
const app = express()
const port = process.env.PORT

app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));

app.use("/api/v1/users",userRoute);
app.use("/api/buses", busRoutes);

app.get('/', (req, res)=>{
    res.send('hello')
})

app.use((err, req, res, next) => {
  console.error("Error:", err.stack);
  res.status(500).json({ success: false, message: "Something went wrong!" });
});

app.listen('9000',()=>{
    console.log(`Server running on port 9000`)
    connectDB();
})