const AsyncHandler = require("express-async-handler");
const YearGroup = require("../../model/Acadmic/YearGroup");
const Admin = require("../../model/Staff/Admin");

//@desc Create year group
//@route POST /api/v1/year-group
//@access Private
const createYearGroup = AsyncHandler(async (req, res) => {
  const { name, academicYear } = req.body;

  //check if exist
  const yearGroup = await YearGroup.findOne({ name });
  if (yearGroup) {
    throw new Error("Year Group allready exist");
  }
  //create
  const yearGroupCreated = await YearGroup.create({
    name,
    academicYear,
    createdBy: req.userAuth._id,
  });
  //find the admin
  const admin = await Admin.findById(req.userAuth._id);
  if (!admin) {
    throw new Error("Admin not found");
  }
  //push year group into admin

  admin.yearGroups.push(yearGroupCreated._id);
  await admin.save();
  res.status(201).json({
    status: "success",
    message: "Year group created successfully",
    data: yearGroupCreated,
  });
});

//@desc Get All Year groups
//@route GET /api/v1/year-groups
//@access Private
const getYearGroups = AsyncHandler(async (req, res) => {
  const yearGroup = await YearGroup.find();
  res.status(200).json({
    status: "success",
    message: "year group successfully",
    data: yearGroup,
  });
});

//@desc Get Single year groups
//@route GET /api/v1/year-groups/:id
//@access Private
const getSingleYearGroup = AsyncHandler(async (req, res) => {
  const yearGroup = await YearGroup.findById(req.params.id);
  res.status(200).json({
    status: "success",
    message: "Year Group single successfully",
    data: yearGroup,
  });
});

//@desc Get Update Year Group
//@route GET /api/v1/year-group/:id
//@access Private
const updateYearGroup = AsyncHandler(async (req, res) => {
  const { name, academicYear } = req.body;

  //check name exists
  const createYearGroupFound = await YearGroup.findOne({ name });
  if (createYearGroupFound) {
    throw new Error("Year Group allready exist");
  }

  const yearGroup = await YearGroup.findByIdAndUpdate(
    req.params.id,
    {
      name,
      academicYear,
      createdBy: req.userAuth._id,
    },
    {
      new: true,
    }
  );
  res.status(200).json({
    status: "success",
    message: "Year Group Updated successfully",
    data: yearGroup,
  });
});

//@desc Delete Subject
//@route GET /api/v1/subject/:id
//@access Private
const deleteYearGroup = AsyncHandler(async (req, res) => {
  await YearGroup.findByIdAndDelete(req.params.id);

  res.status(200).json({
    status: "success",
    message: "Year Group delete successfully",
  });
});

module.exports = {
  createYearGroup,
  getYearGroups,
  getSingleYearGroup,
  updateYearGroup,
  deleteYearGroup,
};
