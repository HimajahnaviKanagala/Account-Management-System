import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./src/routes/authRoutes.js";
import accountRoutes from "./src/routes/accountRoutes.js";

const app=express();
dotenv.config()
app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes);
app.use("/api/account", accountRoutes);

const PORT= process.env.PORT || 5000;

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
})