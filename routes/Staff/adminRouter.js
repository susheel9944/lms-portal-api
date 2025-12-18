const express = require("express");
const {
  register,
  loginAdminCtrl,
  getAlladminsCtrl,
  getProfileAdminCtrl,
  updateAdminCtrl,
  deleteAdminCtrl,
  adminSuspendedTeacherCtrl,
  adminUnsuspendedteacherCtrl,
  adminWithdrawingTeacherCtrl,
  adminUnWithdrawingTeacherCtrl,
  adminPublishExamResultCtrl,
  adminUnpublishExamResultCtrl,
} = require("../../controller/Staff/adminCtrl");
const isLogin = require("../../middleware/isLogin");
const isAdmin = require("../../middleware/isAdmin");

const adminRouter = express.Router();

adminRouter.post("/register", register);
//Login
adminRouter.post("/login", loginAdminCtrl);

//get all admin
adminRouter.get("/", isLogin, getAlladminsCtrl);

//Get single admin
adminRouter.get("/profile", isLogin, isAdmin, getProfileAdminCtrl);

//update admin
adminRouter.put("/", isLogin, isAdmin, updateAdminCtrl);

//delete admin
adminRouter.delete("/:id", deleteAdminCtrl);

//admin suspended teacher
adminRouter.put("/suspend/teacher/:id", adminSuspendedTeacherCtrl);

//admin unsuspended teacher
adminRouter.put("/unsuspend/teacher/:id", adminUnsuspendedteacherCtrl);

//admin withdrawing teacher
adminRouter.put("/withdraw/teacher/:id", adminWithdrawingTeacherCtrl);
//admin unWithdraw teacher
adminRouter.put("/unwithdraw/teacher/:id", adminUnWithdrawingTeacherCtrl);

//admin publish exam result
adminRouter.put("/publish/exam/:id", adminPublishExamResultCtrl);
//admin unpublished exam result
adminRouter.put("/unpublish/exam/:id", adminUnpublishExamResultCtrl);
module.exports = adminRouter;
