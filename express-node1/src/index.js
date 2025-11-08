import app from './app.js'
import connectDb from "./config/dbConfig.js"
import dotenv from "dotenv"

dotenv.config()
connectDb()

app.listen(process.env.PORT,()=>{
    console.log("Server Started...");
})