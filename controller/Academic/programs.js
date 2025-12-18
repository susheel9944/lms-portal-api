const AsyncHandler = require("express-async-handler");
const Admin = require("../../model/Staff/Admin");
const Program = require("../../model/Acadmic/Program");
const Subject = require("../../model/Acadmic/Subject");
//@desc Create program
//@route POST /api/v1/programs
//@access Private
const createProgram = AsyncHandler(async (req, res) => {
  const { name, description } = req.body;
  //check if exist
  const program = await Program.findOne({ name });
  if (program) {
    throw new Error("Program allready exist");
  }
  //create
  const programCreated = await Program.create({
    name,
    description,
    createdBy: req.userAuth._id,
  });
  //push program into admin
  const admin = await Admin.findById(req.userAuth._id);
  admin.programs.push(programCreated._id);
  //save
  await admin.save();
  res.status(201).json({
    status: "success",
    message: "program created successfully",
    data: programCreated,
  });
});

//@desc Get All program
//@route GET /api/v1/programs
//@access Private
const getPrograms = AsyncHandler(async (req, res) => {
  const program = await Program.find();
  res.status(200).json({
    status: "success",
    message: "program  fetch successfully",
    data: program,
  });
});

//@desc Get Single program
//@route GET /api/v1/programs/:id
//@access Private
const getSingleProgram = AsyncHandler(async (req, res) => {
  const program = await Program.findById(req.params.id);
  res.status(200).json({
    status: "success",
    message: "program created successfully",
    data: program,
  });
});

//@desc Get Update program
//@route GET /api/v1/programs/:id
//@access Private
const updateProgram = AsyncHandler(async (req, res) => {
  const { name, description } = req.body;

  //check name exists
  const createProgramFound = await Program.findOne({ name });
  if (createProgramFound) {
    throw new Error("Program allready exist");
  }

  const program = await Program.findByIdAndUpdate(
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
    message: "Program Updated successfully",
    data: program,
  });
});

//@desc Delete Program
//@route GET /api/v1/programs/:id
//@access Private
const deleteProgram = AsyncHandler(async (req, res) => {
  await Program.findByIdAndDelete(req.params.id);

  res.status(200).json({
    status: "success",
    message: "Program delete successfully",
  });
});

//@desc   Add subject to Program
//@route  PUT /api/v1/programs/:id/subjects
//@acess  Private
const addSubjectToProgram = AsyncHandler(async (req, res) => {
  const { name } = req.body;
  //get the program
  const program = await Program.findById(req.params.id);
  if (!program) {
    throw new Error("Program not found");
  }
  //Find the subject
  const subjectFound = await Subject.findOne({ name });
  if (!subjectFound) {
    throw new Error("Subject not found");
  }
  //Check if subject exists
  const subjectExists = program.subjects?.find(
    (sub) => sub?.toString() === subjectFound?._id.toString()
  );
  if (subjectExists) {
    throw new Error("Subject already exists");
  }
  //push the subj into program
  program.subjects.push(subjectFound?._id);
  //save
  await program.save();
  res.status(201).json({
    status: "success",
    message: "Subject added successfully",
    data: program,
  });
});
module.exports = {
  createProgram,
  getPrograms,
  getSingleProgram,
  updateProgram,
  addSubjectToProgram,
  deleteProgram,
};
