const express = require("express");
const isLogin = require("../../middleware/isLogin");
const isAdmin = require("../../middleware/isAdmin");
const {
  studentsCtrl,
  loginStudent,
  studentProfile,
  getAllStudent,
  getSingleStudent,
  studentUpdateProfile,
  adminUpdateStudent,
  writeExam,
} = require("../../controller/students/studentsCtrl");
const isStudentLogin = require("../../middleware/isStudentLogin");
const isStudent = require("../../middleware/isStudent");

const studentRouter = express.Router();
studentRouter.post("/admins/register", isLogin, isAdmin, studentsCtrl);
studentRouter.post("/login", isLogin, isAdmin, loginStudent);
studentRouter.get("/profile", isStudentLogin, isStudent, studentProfile);
studentRouter.get("/", isLogin, isAdmin, getAllStudent);
studentRouter.get("/:studentID/admin", isLogin, isAdmin, getSingleStudent);
studentRouter.put("/update", isStudentLogin, isStudent, studentUpdateProfile);
studentRouter.put(
  "/:studentID/update/admin",
  isLogin,
  isAdmin,
  adminUpdateStudent
);
studentRouter.post("/exam/:examID/write", isStudentLogin, isStudent, writeExam);
module.exports = studentRouter;
