import mongoose from "mongoose";

const StudentData = new mongoose.Schema({
    studentImg: { type: String, required: true},
    studentName: { type: String, required: true},
    deptName: { type: String, required: false }
});

export default mongoose.model("Student", StudentData);