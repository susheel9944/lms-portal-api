const express = require("express");
const morgan = require("morgan");
const adminRouter = require("../routes/Staff/AdminRouter");
const {
  globalErrorHandler,
  notFoundErr,
} = require("../middleware/globalErrorHandler");
const academicYearRouter = require("../routes/Academic/academicYear");
const academicTermRouter = require("../routes/Academic/academicTerm");
const classLevelRouter = require("../routes/Academic/classLevel");
const programRouter = require("../routes/Academic/program");
const subjectRouter = require("../routes/Academic/subject");
const yearGroupRouter = require("../routes/Academic/yearGroup");
const teacherRouter = require("../routes/Staff/teacherRouter");
const examRouter = require("../routes/Academic/ExamRoutes");
const studentRouter = require("../routes/Staff/studentsRouter");
const questionRouter = require("../routes/Academic/questionRoutes");
const examResultRouter = require("../routes/Academic/examResult");

const app = express();

app.use(morgan("dev"));
app.use(express.json()); // pass incoming json data

// app.use((req, res, next) => {
//   console.log(`${req.method} ${req.originalUrl}`);
//   next();
// });

// let user = {
//   name: "susheel",
//   isAdmin: true,
//   isLogin: true,
// };

// const isLogin = (req, res, next) => {
//   if (user.isLogin) {
//     next();
//   } else {
//     res.status(401).json({
//       message: "Unauthorized",
//     });
//   }
// };

// const isAdmin = (req, res, next) => {
//   if (user.isLogin) {
//     next();
//   } else {
//     res.status(401).json({
//       message: "Unauthorized you are not admin",
//     });
//   }
// };
// //Routes
// app.use(isLogin, isAdmin);
//admin register
app.use("/api/v1/admins", adminRouter);
app.use("/api/v1/academic-year", academicYearRouter);
app.use("/api/v1/academic-term", academicTermRouter);
app.use("/api/v1/class-level", classLevelRouter);
app.use("/api/v1/programs", programRouter);
app.use("/api/v1/subjects", subjectRouter);
app.use("/api/v1/year-groups", yearGroupRouter);
app.use("/api/v1/teachers", teacherRouter);
app.use("/api/v1/exams", examRouter);
app.use("/api/v1/students", studentRouter);
app.use("/api/v1/questions", questionRouter);
app.use("/api/v1/exam-result", examResultRouter);

//Not found Error
app.use(notFoundErr);
//Error Handling
app.use(globalErrorHandler);

module.exports = app;
