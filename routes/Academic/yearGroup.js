const express = require("express");
const isLogin = require("../../middleware/isLogin");
const isAdmin = require("../../middleware/isAdmin");
const {
  createYearGroup,
  getYearGroups,
  getSingleYearGroup,
  updateYearGroup,
  deleteYearGroup,
} = require("../../controller/Academic/yearGroupsCtrl");

const yearGroupRouter = express.Router();

yearGroupRouter.post("/", isLogin, isAdmin, createYearGroup);
yearGroupRouter.get("/", isLogin, isAdmin, getYearGroups);
yearGroupRouter.get("/:id", isLogin, isAdmin, getSingleYearGroup);
yearGroupRouter.put("/:id", isLogin, isAdmin, updateYearGroup);
yearGroupRouter.delete("/:id", isLogin, isAdmin, deleteYearGroup);

module.exports = yearGroupRouter;
