import express from "express";
import cors from "cors";
import studentRouter from "./routes/studentRoutes.js"
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js"

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())
app.use("/api",studentRouter)
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Server working");
});

export default app;