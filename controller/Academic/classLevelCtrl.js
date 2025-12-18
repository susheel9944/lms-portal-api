const AsyncHandler = require("express-async-handler");
const Admin = require("../../model/Staff/Admin");
const ClassLevel = require("../../model/Acadmic/ClassLevel");

//@desc Create class level
//@route POST /api/v1/class-level
//@access Private
const createClassLevel = AsyncHandler(async (req, res) => {
  const { name, description } = req.body;
  //check if exist
  const classLevel = await ClassLevel.findOne({ name });
  if (classLevel) {
    throw new Error("class level allready exist");
  }
  //create
  const classLevelCreated = await ClassLevel.create({
    name,
    description,
    createdBy: req.userAuth._id,
  });
  //push class level into admin
  const admin = await Admin.findById(req.userAuth._id);
  admin.classLevels.push(classLevelCreated._id);
  //save
  await admin.save();
  res.status(201).json({
    status: "success",
    message: "class level created successfully",
    data: classLevelCreated,
  });
});

//@desc Get All class level
//@route GET /api/v1/class-level
//@access Private
const getClassLevels = AsyncHandler(async (req, res) => {
  const classLevels = await ClassLevel.find();
  res.status(200).json({
    status: "success",
    message: "class level  fetch successfully",
    data: classLevels,
  });
});

//@desc Get Single class level
//@route GET /api/v1/class-level
//@access Private
const getSingleClassLevel = AsyncHandler(async (req, res) => {
  const classLevel = await ClassLevel.findById(req.params.id);
  res.status(200).json({
    status: "success",
    message: "class level created successfully",
    data: classLevel,
  });
});

//@desc Get Update class level
//@route GET /api/v1/class-level
//@access Private
const updateClassLevel = AsyncHandler(async (req, res) => {
  const { name, description } = req.body;

  //check name exists
  const createClassLevelFound = await ClassLevel.findOne({ name });
  if (createClassLevelFound) {
    throw new Error("Class Level allready exist");
  }

  const classLevel = await ClassLevel.findByIdAndUpdate(
    req.params.id,
    {
      name,
      description,
      createdBy: req.userAuth._id,
    },
    {
      new: true,
    }
  );
  res.status(200).json({
    status: "success",
    message: "class level Updated successfully",
    data: classLevel,
  });
});

//@desc Delete class level
//@route GET /api/v1/class-level
//@access Private
const deleteClassLevel = AsyncHandler(async (req, res) => {
  await ClassLevel.findByIdAndDelete(req.params.id);

  res.status(200).json({
    status: "success",
    message: "class level delete successfully",
  });
});

module.exports = {
  createClassLevel,
  getClassLevels,
  getSingleClassLevel,
  updateClassLevel,
  deleteClassLevel,
};
