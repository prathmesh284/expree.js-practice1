import express from "express";
import {createstudent,deletestudent,getstudentById,getstudents,updatestudent} from "../controller/studentController.js"
const router = express.Router()

router.post("/createstudent",createstudent)
router.get("/getstudentbyid/:id",getstudentById)
router.get("/getallstudents",getstudents)
router.delete("/deletestudent/:id",deletestudent)
router.put("/updatestudentbyid/:id",updatestudent)

export default router;