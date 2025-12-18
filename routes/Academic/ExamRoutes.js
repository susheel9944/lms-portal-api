const express = require("express");
const {
  createExam,
  getExams,
  getSingleExam,
  updatExam,
} = require("../../controller/Academic/ExamCtrl");
const isTeacher = require("../../middleware/isTeacher");
const isTeacherLogin = require("../../middleware/isTeacherLogin");

const examRouter = express.Router();

examRouter.post("/", isTeacherLogin, isTeacher, createExam);
examRouter.get("/", isTeacherLogin, isTeacher, getExams);
examRouter.get("/:id", isTeacherLogin, isTeacher, getSingleExam);
examRouter.put("/:id", isTeacherLogin, isTeacher, updatExam);
module.exports = examRouter;
