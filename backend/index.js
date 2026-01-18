import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';

import express from 'express';  
import { connectDB } from './db/connectDB.js';
import authRouter from "./routes/auth.route.js";


dotenv.config();
const app = express();  

app.use(express.json());  // Middleware to parse JSON request bodies
app.use(cookieParser()); // Middleware to parse cookies
  

console.log("Mounting auth routes at /api/auth");
app.use("/api/auth", authRouter);

app.listen(process.env.PORT, () => {
  connectDB();
  console.log(`Server started on port ${process.env.PORT}`);
}); 
 