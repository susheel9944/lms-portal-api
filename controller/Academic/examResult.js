const AysncHandler = require("express-async-handler");

//@desc Exam results checking
//@route get  /api/v1/exam-result/:checking
//@access Private - Student only

const checkExamResult = AysncHandler(async (req, res) => {
  res.json("checking status");
});

module.exports = checkExamResult;
