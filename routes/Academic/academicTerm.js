const express = require("express");
const {
  createAcademicTerm,
  getAcademicTerms,
  getAcademicTerm,
  updateAcademicTerm,
  deleteAcademicTerm,
} = require("../../controller/Academic/academicTermCtrl");
const isLogin = require("../../middleware/isLogin");
const isAdmin = require("../../middleware/isAdmin");

const academicTermRouter = express.Router();

academicTermRouter.post("/", isLogin, isAdmin, createAcademicTerm);
academicTermRouter.get("/", isLogin, isAdmin, getAcademicTerms);
academicTermRouter.get("/:id", isLogin, isAdmin, getAcademicTerm);
academicTermRouter.put("/:id", isLogin, isAdmin, updateAcademicTerm);
academicTermRouter.delete("/:id", isLogin, isAdmin, deleteAcademicTerm);

module.exports = academicTermRouter;
