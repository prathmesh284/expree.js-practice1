import express from "express";
import cors from "cors";
import studentRouter from "./routes/studentRoutes.js"
import dotenv from "dotenv";

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())
app.use("/api",studentRouter)

app.get("/", (req, res) => {
  res.send("Server working");
});

export default app;