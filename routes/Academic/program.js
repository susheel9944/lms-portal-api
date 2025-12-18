const express = require("express");

const isLogin = require("../../middleware/isLogin");
const isAdmin = require("../../middleware/isAdmin");
const {
  createProgram,
  getPrograms,
  getSingleProgram,
  updateProgram,
  addSubjectToProgram,
  deleteProgram,
} = require("../../controller/Academic/programs");

const programRouter = express.Router();

programRouter.post("/", isLogin, isAdmin, createProgram);
programRouter.get("/", isLogin, isAdmin, getPrograms);
programRouter.get("/:id", isLogin, isAdmin, getSingleProgram);
programRouter.put("/:id", isLogin, isAdmin, updateProgram);
programRouter.post("/:id/subjects", isLogin, isAdmin, addSubjectToProgram);
programRouter.delete("/:id", isLogin, isAdmin, deleteProgram);

module.exports = programRouter;
