import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import express from 'express';  
import { connectDB } from './db/connectDB.js';
import authRouter from "./routes/auth.route.js";


dotenv.config();
const app = express();  

app.use(express.json());  // Middleware to parse JSON request bodies
app.use(cookieParser()); // Middleware to parse cookies
  
app.use(cors({ origin: "http://localhost:5173", credentials: true }));

console.log("Mounting auth routes at /api/auth");
app.use("/api/auth", authRouter);

app.listen(process.env.PORT, () => {
  connectDB();
  console.log(`Server started on port ${process.env.PORT}`);
}); 
 