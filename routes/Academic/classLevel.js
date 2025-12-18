const express = require("express");

const isLogin = require("../../middleware/isLogin");
const isAdmin = require("../../middleware/isAdmin");
const {
  createClassLevel,
  getClassLevels,
  getSingleClassLevel,
  updateClassLevel,
  deleteClassLevel,
} = require("../../controller/Academic/classLevelCtrl");

const classLevelRouter = express.Router();

classLevelRouter.post("/", isLogin, isAdmin, createClassLevel);
classLevelRouter.get("/", isLogin, isAdmin, getClassLevels);
classLevelRouter.get("/:id", isLogin, isAdmin, getSingleClassLevel);
classLevelRouter.put("/:id", isLogin, isAdmin, updateClassLevel);
classLevelRouter.delete("/:id", isLogin, isAdmin, deleteClassLevel);

module.exports = classLevelRouter;
