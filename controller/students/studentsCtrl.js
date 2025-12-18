const AsyncHandler = require("express-async-handler");
const Student = require("../../model/Acadmic/Student");
const { haspassword, isPassMatched } = require("../../utils/helpers");
const generateToken = require("../../utils/generateToken");
const Exam = require("../../model/Acadmic/Exam");
const ExamResult = require("../../model/Acadmic/ExamResult");

//@desc Create student admin
//@route POST /api/v1/students/admins/register
//@access Public
const studentsCtrl = AsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const student = await Student.findOne({ email });
  if (student) {
    throw new Error("Student already exist");
  }

  //hash password
  const hashedPassword = await haspassword(password);

  //create
  const teacherPassword = await Student.create({
    name,
    email,
    password: hashedPassword,
  });
  res.status(201).json({
    status: "success",
    message: "Teacher registred successfully",
    data: teacherPassword,
  });
});

//@desc Student login
//@route POST /api/v1/students/login
//@access Public
const loginStudent = AsyncHandler(async (req, res) => {
  const { email, password } = req.body;
  //find the user
  const student = await Student.findOne({ email });
  if (!student) {
    return res.json({ message: "Invalid login crendential" });
  }
  //verify the password
  const isMatched = await isPassMatched(password, student?.password);
  if (!isMatched) {
    return res.json({ message: "Invalid login crendential" });
  } else {
    res.status(200).json({
      status: "success",
      message: "Student login successfully",
      data: generateToken(student?._id),
    });
  }
});

//@desc Student profile
//@route POST /api/v1/students/profile
//@access Public
const studentProfile = AsyncHandler(async (req, res) => {
  const student = await Student.findById(req.userAuth?._id).select(
    "-password -createAt, -updatedAt"
  );
  if (!student) {
    throw new Error("Student not found");
  }
  res.status(200).json({
    status: "success",
    message: "Student profile fetched successfully",
    data: student,
  });
});

//@desc Student profile
//@route POST /api/v1/students/profile
//@access Public

const getAllStudent = AsyncHandler(async (req, res) => {
  const student = await Student.find();
  res.status(200).json({
    status: "success",
    message: "get All Student successfully",
    data: student,
  });
});

//@desc get single Student
//@route POST /api/v1/students/studentID/admin
//@access Private admin only

const getSingleStudent = AsyncHandler(async (req, res) => {
  const studentID = await req.params.studentID;
  //find the student
  const student = await Student.findById(studentID);
  if (!student) {
    throw new Error("Student not found");
  }
  res.status(200).json({
    status: "success",
    message: "get Student successfully",
    data: student,
  });
});

//@desc Student updating profile
//@route POST /api/v1/students/update
//@access Private admin only

const studentUpdateProfile = AsyncHandler(async (req, res) => {
  const { email, password } = req.body;
  //if email is token
  const emailExist = await Student.findOne({ email });
  if (emailExist) {
    throw new Error("This email is taken/exist");
  }
  //hash password
  //check if user is updating password
  if (password) {
    //update
    const student = await Student.findByIdAndUpdate(
      req.userAuth.id,
      {
        email,
        password: await haspassword(password),
      },
      {
        new: true,
        runValidators: true,
      }
    );
    res.status(200).json({
      status: "success",
      message: "Student update successfully",
      data: student,
    });
  } else {
    //update
    const student = await Student.findByIdAndUpdate(
      req.userAuth._id,
      {
        email,
      },
      {
        new: true,
        runValidators: true,
      }
    );
    res.status(200).json({
      status: "success",
      data: student,
      message: "Student updated Successfully",
    });
  }
});

//@desc Admin updating Students eg: Assigning classes..
//@route POST /api/v1/students/:studentID/update/admin
//@access Private admin only

const adminUpdateStudent = AsyncHandler(async (req, res) => {
  const {
    classLevels,
    academicYear,
    program,
    name,
    email,
    perfectName,
    isSuspended,
    isWitdraw,
  } = req.body;

  //find the student by id
  const studentFound = await Student.findById(req.params.studentID);
  if (!studentFound) {
    throw new Error("Student not found");
  }
  //update
  const studentUpdated = await Student.findByIdAndUpdate(
    req.params.studentID,
    {
      $set: {
        name,
        email,
        isSuspended,
        isWitdraw,
        academicYear,
        program,
        perfectName,
      },
      $addToSet: {
        classLevels,
      },
    },
    {
      new: true,
    }
  );
  //response send
  res.status(200).json({
    status: "success",
    message: "Student updated Successfully",
    data: studentUpdated,
  });
});

//@desc Student taking exams
//@route POST /api/v1/students/exams/:examID/write
//@access Private student only

const writeExam = AsyncHandler(async (req, res) => {
  //get student
  const studentFound = await Student.findById(req.userAuth?._id);
  if (!studentFound) {
    throw new Error("Student not found");
  }
  //Get exam
  const examFound = await Exam.findById(req.params.examID)
    .populate("questions")
    .populate("academicTerm");

  if (!examFound) {
    throw new Error("Exam not found");
  }
  //get questions
  const questions = examFound?.question;
  //get students questions
  const studentAnswers = req.body.answers;

  //check if student answered all questions
  if (studentAnswers.length !== questions.length) {
    throw new Error("You have not answered all the questions");
  }

  //check if student has already taken the exams
  const studentFoundInResults = await ExamResult.findOne({
    student: studentFound?._id,
  });
  if (studentFoundInResults) {
    throw new Error("You have already written this exam");
  }

  //check if student is suspende/withdrawn
  // if (studentFound.isWithdrawn || studentFound.isSuspended) {
  //   throw new Error("You are suspended/withdrawn, you can't take this exam");
  // }

  //Build report object
  let correctanswers = 0;
  let wrongAnswers = 0;
  let status = ""; //failed/passed
  let grade = 0;
  let remarks = "";
  let score = 0;
  let answeredQuestions = [];

  //check for answers
  for (let i = 0; i < questions.length; i++) {
    //find the question
    const question = questions[i];
    //check if the answer is correct
    if (question.correctAnswer === studentAnswers[i]) {
      correctanswers++;
      score++;
      question.isCorrect = true;
    } else {
      wrongAnswers++;
    }
  }
  //calculate reports
  totalQuestions = questions.length;
  grade = (correctanswers / questions.length) * 100;
  answeredQuestions = questions.map((question) => {
    return {
      question: question.question,
      correctanswer: question.correctAnswer,
      isCorrect: question.isCorrect,
    };
  });

  //calculate status
  if (grade >= 50) {
    status = "Pass";
  } else {
    status = "Fail";
  }

  //Remarks
  if (grade >= 80) {
    remarks = "Excellent";
  } else if (grade >= 70) {
    remarks = "Very Good";
  } else if (grade >= 60) {
    remarks = "Good";
  } else if (grade >= 50) {
    remarks = "Fair";
  } else {
    remarks = "Poor";
  }

  //Generate Exam results
  const examResults = await ExamResult.create({
    student: studentFound?._id,
    exam: examFound?._id,
    grade,
    score,
    status,
    remarks,
    classLevel: examFound?.classLevel,
    academicTerm: examFound?.academicTerm,
    academicYear: examFound?.academicYear,
  });
  // //push the results into
  studentFound.examResults.push(examResults?._id);
  // //save
  await studentFound.save();

  //Promoting
  //promote student to level 200
  if (
    examFound.academicTerm.name === "3rd term" &&
    status === "Pass" &&
    studentFound?.currentClassLevel === "Level 100"
  ) {
    studentFound.classLevels.push("Level 200");
    studentFound.currentClassLevel = "Level 200";
    await studentFound.save();
  }

  //promote student to level 300
  if (
    examFound.academicTerm.name === "3rd term" &&
    status === "Pass" &&
    studentFound?.currentClassLevel === "Level 200"
  ) {
    studentFound.classLevels.push("Level 300");
    studentFound.currentClassLevel = "Level 300";
    await studentFound.save();
  }

  //promote student to level 400
  if (
    examFound.academicTerm.name === "3rd term" &&
    status === "Pass" &&
    studentFound?.currentClassLevel === "Level 300"
  ) {
    studentFound.classLevels.push("Level 400");
    studentFound.currentClassLevel = "Level 400";
    await studentFound.save();
  }

  //promote student to graduate
  if (
    examFound.academicTerm.name === "3rd term" &&
    status === "Pass" &&
    studentFound?.currentClassLevel === "Level 400"
  ) {
    studentFound.isGraduated = true;
    studentFound.yearGraduatted = new Date();
    await studentFound.save();
  }

  res.status(200).json({
    status: "success",
    data: "You have submitted your exam. Check later for the results",
  });
});
module.exports = {
  studentsCtrl,
  loginStudent,
  studentProfile,
  getAllStudent,
  getSingleStudent,
  studentUpdateProfile,
  adminUpdateStudent,
  writeExam,
};
