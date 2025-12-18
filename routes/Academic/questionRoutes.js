const express = require("express");
const isTeacher = require("../../middleware/isTeacher");
const isTeacherLogin = require("../../middleware/isTeacherLogin");
const {
  createQuestion,
  getAllQuestion,
  getSingleQuestion,
  updatQuestion,
} = require("../../controller/Academic/QuestionCtrl");

const questionRouter = express.Router();

questionRouter.get("/", isTeacherLogin, isTeacher, getAllQuestion);
questionRouter.get("/:id", isTeacherLogin, isTeacher, getSingleQuestion);
questionRouter.post("/:examID", isTeacherLogin, isTeacher, createQuestion);
questionRouter.put("/:id", isTeacherLogin, isTeacher, updatQuestion);

module.exports = questionRouter;
