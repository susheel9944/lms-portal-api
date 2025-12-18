const AsyncHandler = require("express-async-handler");
const Program = require("../../model/Acadmic/Program");
const Subject = require("../../model/Acadmic/Subject");

//@desc Create Subject
//@route POST /api/v1/subjects
//@access Private
const createSubject = AsyncHandler(async (req, res) => {
  const { name, description, academicTerm } = req.body;

  //find the program
  const programFound = await Program.findById(req.params.programId);
  if (!programFound) {
    throw new Error("Program not found");
  }

  //check if exist
  const subjectFound = await Subject.findOne({ name });
  if (subjectFound) {
    throw new Error("Subject allready exist");
  }
  //create
  const subjectCreated = await Subject.create({
    name,
    description,
    academicTerm,
    createdBy: req.userAuth._id,
  });
  //push to the program
  programFound.students.push(subjectCreated._id);
  await programFound.save();
  res.status(201).json({
    status: "success",
    message: "program created successfully",
    data: subjectCreated,
  });
});

//@desc Get All subject
//@route GET /api/v1/subjects
//@access Private
const getSubjects = AsyncHandler(async (req, res) => {
  const subject = await Subject.find();
  res.status(200).json({
    status: "success",
    message: "subject  fetch successfully",
    data: subject,
  });
});

//@desc Get Single subject
//@route GET /api/v1/subject/:id
//@access Private
const getSingleSubject = AsyncHandler(async (req, res) => {
  const subject = await Subject.findById(req.params.id);
  res.status(200).json({
    status: "success",
    message: "subject single successfully",
    data: subject,
  });
});

//@desc Get Update subject
//@route GET /api/v1/subjects/:id
//@access Private
const updateSubject = AsyncHandler(async (req, res) => {
  const { name, description, academicTerm } = req.body;

  //check name exists
  const createSubjectFound = await Subject.findOne({ name });
  if (createSubjectFound) {
    throw new Error("Subject allready exist");
  }

  const subject = await Subject.findByIdAndUpdate(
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
    message: "Subject Updated successfully",
    data: subject,
  });
});

//@desc Delete Subject
//@route GET /api/v1/subject/:id
//@access Private
const deleteSubject = AsyncHandler(async (req, res) => {
  await Subject.findByIdAndDelete(req.params.id);

  res.status(200).json({
    status: "success",
    message: "Subject delete successfully",
  });
});

module.exports = {
  createSubject,
  getSubjects,
  getSingleSubject,
  updateSubject,
  deleteSubject,
};
