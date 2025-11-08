import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {type:String, required:true},
    city: {type:String, required:true}
},{timestamps:true})

export default mongoose.model("student",studentSchema);