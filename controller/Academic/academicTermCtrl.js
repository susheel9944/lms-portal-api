const AsyncHandler = require("express-async-handler");
const AcademicTerm = require("../../model/Acadmic/AcadmicTerm");
const Admin = require("../../model/Staff/Admin");

//@desc Create Academic term
//@route POST /api/v1/academic-term
//@access Private
const createAcademicTerm = AsyncHandler(async (req, res) => {
  const { name, description, duration } = req.body;
  //check if exist
  const academicTerm = await AcademicTerm.findOne({ name });
  if (academicTerm) {
    throw new Error("Academic Term allready exist");
  }
  //create
  const academicTermCreated = await AcademicTerm.create({
    name,
    description,
    duration,
    createdBy: req.userAuth._id,
  });
  //push academic term into admin
  const admin = await Admin.findById(req.userAuth._id);
  admin.academicTerms.push(academicTermCreated._id);
  await admin.save();
  res.status(201).json({
    status: "success",
    message: "Academic Term created successfully",
    data: academicTermCreated,
  });
});

//@desc Get All Academic Term
//@route GET /api/v1/academic-term
//@access Private
const getAcademicTerms = AsyncHandler(async (req, res) => {
  const academicTerms = await AcademicTerm.find();
  res.status(200).json({
    status: "success",
    message: "Academic term  fetch successfully",
    data: academicTerms,
  });
});

//@desc Get Single Academic Term
//@route GET /api/v1/academic-year
//@access Private
const getAcademicTerm = AsyncHandler(async (req, res) => {
  const academicTerm = await AcademicTerm.findById(req.params.id);
  res.status(200).json({
    status: "success",
    message: "Academic term created successfully",
    data: academicTerm,
  });
});

//@desc Get Update Academic Term
//@route GET /api/v1/academic-year
//@access Private
const updateAcademicTerm = AsyncHandler(async (req, res) => {
  const { name, description, duration } = req.body;

  //check name exists
  const createAcademicYearFound = await AcademicTerm.findOne({ name });
  if (createAcademicYearFound) {
    throw new Error("Academic Year allready exist");
  }

  const academicTerm = await AcademicTerm.findByIdAndUpdate(
    req.params.id,
    {
      name,
      description,
      duration,
      createdBy: req.userAuth._id,
    },
    {
      new: true,
    }
  );
  res.status(200).json({
    status: "success",
    message: "Academic Term Updated successfully",
    data: academicTerm,
  });
});

//@desc Delete Academic Term
//@route GET /api/v1/academic-year
//@access Private
const deleteAcademicTerm = AsyncHandler(async (req, res) => {
  await AcademicTerm.findByIdAndDelete(req.params.id);

  res.status(200).json({
    status: "success",
    message: "Academic Term delete successfully",
  });
});

module.exports = {
  createAcademicTerm,
  getAcademicTerms,
  getAcademicTerm,
  updateAcademicTerm,
  deleteAcademicTerm,
};
