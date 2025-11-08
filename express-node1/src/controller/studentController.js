import students from "../models/students.js";

export const createstudent = async (req,res) =>{
    try{
        const student = await students.create(req.body)
        res.status(201).json(student)
    }catch(error){
        console.log("failed to get students")
        res.json({
            msg:"failed to get students"
        })
    }
}

export const getstudents = async (req,res) =>{
    try{
        const student = await students.find()
        res.status(201).json(student)
    }catch(error){
        console.log("failed to get students")
        res.json({
            msg:"failed to get students"
        })
    }
}

export const getstudentById = async (req,res) =>{
    try{
        const student = await students.findById(req.params.id)
        res.status(201).json(student)
    }catch(error){
        console.log("failed to get students")
        res.json({
            msg:"failed to get students"
        })
    }
}

export const updatestudent = async (req,res) =>{
    try{
        const updated = await students.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    }catch(error){
        console.log("failed to get students")
        res.json({
            msg:"failed to get students"
        })
    }
}

export const deletestudent = async (req,res) =>{
    try{
        await students.findByIdAndDelete(req.params.id);
        res.json({message: "User deleted successfully"});
    }catch(error){
        console.log("failed to get students")
        res.json({msg:"failed to get students"})
    }
}
