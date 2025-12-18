const express = require("express");
const isLogin = require("../../middleware/isLogin");
const isAdmin = require("../../middleware/isAdmin");
const {
  createSubject,
  getSubjects,
  getSingleSubject,
  updateSubject,
  deleteSubject,
} = require("../../controller/Academic/subjects");

const subjectRouter = express.Router();

subjectRouter.post("/:programId", isLogin, isAdmin, createSubject);
subjectRouter.get("/", isLogin, isAdmin, getSubjects);
subjectRouter.get("/:id", isLogin, isAdmin, getSingleSubject);
subjectRouter.put("/:id", isLogin, isAdmin, updateSubject);
subjectRouter.delete("/:id", isLogin, isAdmin, deleteSubject);

module.exports = subjectRouter;
