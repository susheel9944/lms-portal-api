const AysncHandler = require("express-async-handler");
const Teacher = require("../../model/Staff/Teacher");
const Exam = require("../../model/Acadmic/Exam");

//@desc  Create Exam
//@route POST /api/v1/exams
//@acess Private  Teachers only

const createExam = AysncHandler(async (req, res) => {
  const {
    name,
    description,
    subject,
    program,
    academicTerm,
    duration,
    examTime,
    examType,
    createdBy,
    academicYear,
    classLevel,
  } = req.body;
  //find teacher
  const teacherFound = await Teacher.findById(req.userAuth?._id);
  if (!teacherFound) {
    throw new Error("Teacher not found");
  }
  //exam exists
  const examExists = await Exam.findOne({ name });
  if (examExists) {
    throw new Error("Exam already exists");
  }
  //create
  const examCreated = new Exam({
    name,
    description,
    academicTerm,
    academicYear,
    classLevel,
    createdBy,
    duration,
    examTime,
    examType,
    subject,
    program,
    createdBy: req.userAuth?._id,
  });
  //push the exam into teacher
  teacherFound.examsCreated.push(examCreated._id);
  //save exam
  await examCreated.save();
  await teacherFound.save();
  res.status(201).json({
    status: "success",
    message: "Exam created",
    data: examCreated,
  });
});

//@desc  get all Exams
//@route POST /api/v1/exams
//@acess Private

const getExams = AysncHandler(async (req, res) => {
  const exams = await Exam.find().populate({
    path: "question",
    populate: {
      path: "createdBy",
      model: "Teacher", // must match the model name
    },
  });

  res.status(200).json({
    status: "success",
    message: "Exams fetched successfully",
    data: exams,
  });
});

//@desc  get all Exams
//@route POST /api/v1/exams/:id
//@acess Private

const getSingleExam = AysncHandler(async (req, res) => {
  const getExam = await Exam.find();
  res.status(200).json({
    status: "success",
    message: "Get Single Exams",
    data: getExam,
  });
});

//@desc  update Exam
//@route PUT /api/v1/exams/:id
//@acess Private - Teacher only

//@desc   Update  Exam
//@route  PUT /api/v1/exams/:id
//@acess  Private  - Teacher only

const updatExam = AysncHandler(async (req, res) => {
  const {
    name,
    description,
    subject,
    program,
    academicTerm,
    duration,
    examDate,
    examTime,
    examType,
    createdBy,
    academicYear,
    classLevel,
  } = req.body;
  //check name exists
  const examFound = await Exam.findOne({ name });
  if (examFound) {
    throw new Error("Exam already exists");
  }

  const examUpdated = await Exam.findByIdAndUpdate(
    req.params.id,
    {
      name,
      description,
      subject,
      program,
      academicTerm,
      duration,
      examDate,
      examTime,
      examType,
      createdBy,
      academicYear,
      classLevel,
      createdBy: req.userAuth._id,
    },
    {
      new: true,
    }
  );

  res.status(201).json({
    status: "success",
    message: "Exam  updated successfully",
    data: examUpdated,
  });
});
module.exports = {
  createExam,
  getExams,
  getSingleExam,
  updatExam,
};
