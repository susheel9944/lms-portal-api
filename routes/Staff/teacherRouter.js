const express = require("express");
const {
  adminRegisterTeacher,
  loginTeacher,
  getAllTeachersAdmin,
  getTeacherByAdmin,
  getTeacherProfile,
  teacherUpdateProfile,
  adminUpdateTeacher,
} = require("../../controller/Staff/teacherCtrl");
const isLogin = require("../../middleware/isLogin");
const isAdmin = require("../../middleware/isAdmin");
const isTeacherLogin = require("../../middleware/isTeacherLogin");
const isTeacher = require("../../middleware/isTeacher");

const teacherRouter = express.Router();

teacherRouter.post("/admins/register", isLogin, isAdmin, adminRegisterTeacher);
teacherRouter.post("/login", loginTeacher);
teacherRouter.get("/admin", isLogin, isAdmin, getAllTeachersAdmin);
teacherRouter.get("/:teacherID/admin", isLogin, isAdmin, getTeacherByAdmin);
teacherRouter.put(
  "/:teacherID/update",
  isTeacherLogin,
  isTeacher,
  teacherUpdateProfile
);
teacherRouter.put(
  "/:teacherID/update/admin",
  isLogin,
  isAdmin,
  adminUpdateTeacher
);
teacherRouter.get("/profile", isTeacherLogin, isTeacher, getTeacherProfile);
module.exports = teacherRouter;
