import Student from "../models/Student.js";
import express from "express";

const router = express.Router();

// Get all students
router.get("/", async (req,res) => {
    const students = await Student.find();
    res.json(students);
});

// Get student record by id
router.get("/:id", async(req,res) => {
    const Student = await Student.findById(req.params.id);
    res.json(Student); 
});

// post
router.post("/", async(req,res) => {
    const {studentImg, studentName, deptName} = req.body;
    
    const newStudent = new Student({studentImg, studentName, deptName});
    await newStudent.save();

    res.json(newStudent);
})

//put
router.put("/:id", async (req,res) => {
    const { studentImg, studentName, deptName } = req.body;

    const updated = await Student.findByIdAndUpdate(
        req.params.id,
        { studentImg, studentName, deptName },
        {new: true}
    );

    res.json(updated);
});

//delete a student record by id
router.delete("/:id", async(req,res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({message: "student record deleted"});
});

export default router;