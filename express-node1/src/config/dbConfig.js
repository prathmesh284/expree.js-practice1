import mongoose from "mongoose";

const dbconnection = async () =>{
    try{
        await mongoose.connect(process.env.DB_URL);
        console.log("connection successfull");
    }catch(error){
        console.log("Error in DB connection",error.message);
    }
}

export default dbconnection;