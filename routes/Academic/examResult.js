const express = require("express");
const checkExamResult = require("../../controller/Academic/examResult");

const examResultRouter = express.Router();

examResultRouter.get("/", checkExamResult);

module.exports = examResultRouter;
