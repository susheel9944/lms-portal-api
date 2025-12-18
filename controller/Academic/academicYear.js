const AsyncHandler = require("express-async-handler");
const AcademicYear = require("../../model/Acadmic/AcademicYear");
const Admin = require("../../model/Staff/Admin");

//@desc Create Academic Year
//@route POST /api/v1/academic-year
//@access Private
const createAcademicYear = AsyncHandler(async (req, res) => {
  const { name, fromYear, toYear } = req.body;
  //check if exist
  const academicYear = await AcademicYear.findOne({ name });
  if (academicYear) {
    throw new Error("Academic year allready exist");
  }
  //create
  const academicYearCreated = await AcademicYear.create({
    name,
    fromYear,
    toYear,
    createdBy: req.userAuth._id,
  });
  //push academic year into admin
  const admin = await Admin.findById(req.userAuth._id);
  admin.academicYears.push(academicYearCreated._id);
  await admin.save();
  res.status(201).json({
    status: "success",
    message: "Academic year created successfully",
    data: academicYearCreated,
  });
});

//@desc Get All Academic Year
//@route GET /api/v1/academic-year
//@access Private
const getAcademicYears = AsyncHandler(async (req, res) => {
  const academicYears = await AcademicYear.find();
  res.status(200).json({
    status: "success",
    message: "Academic year created successfully",
    data: academicYears,
  });
});

//@desc Get Single Academic Year
//@route GET /api/v1/academic-year
//@access Private
const getAcademicYear = AsyncHandler(async (req, res) => {
  const academicYear = await AcademicYear.findById(req.params.id);
  res.status(200).json({
    status: "success",
    message: "Academic year created successfully",
    data: academicYear,
  });
});

//@desc Get Single Academic Year
//@route GET /api/v1/academic-year
//@access Private
const updateAcademicYear = AsyncHandler(async (req, res) => {
  const { name, fromYear, toYear } = req.body;

  //check name exists
  const createAcademicYearFound = await AcademicYear.findOne({ name });
  if (createAcademicYearFound) {
    throw new Error("Academic Year allready exist");
  }

  const academicYear = await AcademicYear.findByIdAndUpdate(
    req.params.id,
    {
      name,
      fromYear,
      toYear,
      createdBy: req.userAuth._id,
    },
    {
      new: true,
    }
  );
  res.status(200).json({
    status: "success",
    message: "Academic year Updated successfully",
    data: academicYear,
  });
});

const deleteAcademicYear = AsyncHandler(async (req, res) => {
  await AcademicYear.findByIdAndDelete(req.params.id);

  res.status(200).json({
    status: "success",
    message: "Academic year delete successfully",
  });
});

module.exports = {
  createAcademicYear,
  getAcademicYears,
  getAcademicYear,
  updateAcademicYear,
  deleteAcademicYear,
};
