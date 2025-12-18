const AsyncHandler = require("express-async-handler");
const Teacher = require("../../model/Staff/Teacher");
const { haspassword, isPassMatched } = require("../../utils/helpers");
const generateToken = require("../../utils/generateToken");

//@desc Admin Register Teacher
//@route POST /api/v1/teachers/admins/register
//@access Private

const adminRegisterTeacher = AsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  //check if teacher already exists
  const teacher = await Teacher.findOne({ email });
  if (teacher) {
    throw new Error("Teacher already employed");
  }
  //Hash password
  const hashedPassword = await haspassword(password);
  //create
  const teacherCreated = await Teacher.create({
    name,
    email,
    password: hashedPassword,
  });
  //send teacher data
  res.status(201).json({
    status: "success",
    message: "Teacher registered successfully",
    data: teacherCreated,
  });
});

//@desc login a Teacher
//@route POST /api/v1/teachers/login
//@access Public

const loginTeacher = AsyncHandler(async (req, res) => {
  const { email, password } = req.body;
  //find the user
  const teacher = await Teacher.findOne({ email });
  if (!teacher) {
    return res.json({ message: "Invalid login crendentials" });
  }
  //verify the password
  const isMatched = await isPassMatched(password, teacher?.password);
  if (!isMatched) {
    return res.json({ message: "Invalid login crendentials" });
  } else {
    res.status(200).json({
      status: "success",
      message: "Teacher logined in successfully",
      data: generateToken(teacher?._id),
    });
  }
});

//@desc    Get all Teachers
//@route   GET /api/v1/admin/teachers
//@access  Private admin only

const getAllTeachersAdmin = AsyncHandler(async (req, res) => {
  const teachers = await Teacher.find();
  res.status(200).json({
    status: "success",
    message: "Teachers fetched successfully",
    data: teachers,
  });
});

//@desc Get Single Teacher
//@route GET /api/v1/teachers/:teacherID/admin
//@access Private

const getTeacherByAdmin = AsyncHandler(async (req, res) => {
  const teacherID = req.params.teacherID;

  //find the teacher
  const teacher = await Teacher.findById(teacherID);
  if (!teacher) {
    throw new Error("Teacher not Found");
  }
  res.status(200).json({
    status: "success",
    message: "Teacher fetched successfully",
    data: teacher,
  });
});

//@desc Get Teacher Profile
//@route GET /api/v1/teachers/profile
//@access Tecaher only

const getTeacherProfile = AsyncHandler(async (req, res) => {
  const teacher = await Teacher.findById(req.userAuth?._id).select(
    "-password -createdAt -updatedAt"
  );
  if (!teacher) {
    throw new Error("Teacher not found");
  }
  res.status(200).json({
    status: "success",
    message: "Teacher Profile fetched successfully",
    data: teacher,
  });
});

//@desc Get Teacher Profile
//@route GET /api/v1/teachers/:id/update
//@access Tecaher only

const teacherUpdateProfile = AsyncHandler(async (req, res) => {
  const { email, name, password } = req.body;
  //if email is taken
  const emailExist = await Teacher.findOne({ email });
  if (emailExist) {
    throw new Error("This email is taken/exist");
  } else {
    //check if user is updating password
    if (password) {
      //update
      const teacher = await Teacher.findOneAndUpdate(
        { _id: req.userAuth._id },
        {
          email,
          name,
          ...(password && { password: await haspassword(password) }),
        },
        { new: true, runValidators: true }
      );

      res.status(200).json({
        status: "success",
        data: teacher,
        message: "Teacher updated successfully",
      });
    } else {
      //update
      const admin = await Teacher.findOneAndUpdate(
        req.userAuth._id,
        {
          email,
          name,
        },
        {
          new: true, //get Updated Data
          runValidators: true,
        }
      );
      res.status(200).json({
        status: "success",
        data: Teacher,
        message: "Teacher Update successfully",
      });
    }
  }
});

//@desc Get Teacher Profile
//@route GET /api/v1/teachers/:teacherID/update/admin
//@access Tecaher only

const adminUpdateTeacher = AsyncHandler(async (req, res) => {
  const { program, classLevel, academicYear, subject } = req.body;
  //if email is taken
  const teacherFound = await Teacher.findById(req.params.teacherID);
  if (!teacherFound) {
    throw new Error("Teacher not found");
  }
  //Check if teacher withdraw
  if (teacherFound.isWitdrawn) {
    throw new Error("Access denied, teacher is withdraw");
  }
  //assign a program
  if (program) {
    teacherFound.program = program;
    await teacherFound.save();
    res.status(200).json({
      status: "success",
      data: teacherFound,
      message: "Teacher updated Successfully",
    });
  }
  //assign class level
  if (classLevel) {
    teacherFound.classLevel = classLevel;
    await teacherFound.save();
    res.status(200).json({
      status: "success",
      data: teacherFound,
      message: "Teacher updated Successfully",
    });
  }

  //assign academic year
  if (academicYear) {
    teacherFound.academicYear = academicYear;
    await teacherFound.save();
    res.status(200).json({
      status: "success",
      data: teacherFound,
      message: "Teacher updated Successfully",
    });
  }
  //assign subject
  if (subject) {
    teacherFound.subject = subject;
    await teacherFound.save();
    res.status(200).json({
      status: "success",
      data: teacherFound,
      message: "Teacher updated Successfully",
    });
  }
});

module.exports = {
  adminRegisterTeacher,
  loginTeacher,
  getAllTeachersAdmin,
  getTeacherByAdmin,
  getTeacherProfile,
  teacherUpdateProfile,
  adminUpdateTeacher,
};
