const AysncHandler = require("express-async-handler");
const Exam = require("../../model/Acadmic/Exam");
const Question = require("../../model/Acadmic/Question");

//@desc  Create Question
//@route POST /api/v1/questions/:examID
//@acess Private  Teachers only

const createQuestion = AysncHandler(async (req, res) => {
  const { question, optionA, optionB, optionC, optionD, correctAnswer } =
    req.body;
  //find the exam
  const examFound = await Exam.findById(req.params.examID);
  if (!examFound) {
    throw new Error("Exam not found");
  }
  //check if question
  const questionExist = await Question.findOne({ question });
  if (questionExist) {
    throw new Error("Question already exists");
  }
  //create exam
  const questionCreated = await Question.create({
    question,
    optionA,
    optionB,
    optionC,
    optionD,
    correctAnswer,
    createdBy: req.userAuth._id,
  });
  //add the question into exam
  examFound.question.push(questionCreated?._id);
  //save
  await examFound.save();
  res.status(201).json({
    status: "success",
    message: "Question created",
    data: questionCreated,
  });
});

//@desc  All Question
//@route GET /api/v1/questions
//@acess Private Teacher only

const getAllQuestion = AysncHandler(async (req, res) => {
  const question = await Question.find();
  res.status(200).json({
    status: "success",
    message: "All Question fetch Successfully",
    data: question,
  });
});

//@desc  Single Question
//@route GET /api/v1/questions/:id
//@acess Private Teacher only

const getSingleQuestion = AysncHandler(async (req, res) => {
  const questionSingle = await Question.findById(req.params.id);
  res.status(200).json({
    status: "success",
    message: "Get Single Question",
    data: questionSingle,
  });
});

//@desc  update Question
//@route GET /api/v1/questions/:id
//@acess Private Teacher only

//@desc   Update  Question
//@route  PUT /api/v1/questions/:id
//@acess  Private Teacher only

const updatQuestion = AysncHandler(async (req, res) => {
  const { question, optionA, optionB, optionC, optionD, correctAnswer } =
    req.body;
  //check name exists
  const questionFound = await Question.findOne({ question });
  if (questionFound) {
    throw new Error("Question already exists");
  }
  const questionUpdate = await Question.findByIdAndUpdate(
    req.params.id,
    {
      question,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer,
      createdBy: req.userAuth._id,
    },
    {
      new: true,
    }
  );

  res.status(201).json({
    status: "success",
    message: "Question  updated successfully",
    data: questionUpdate,
  });
});

module.exports = {
  createQuestion,
  getAllQuestion,
  getSingleQuestion,
  updatQuestion,
};
