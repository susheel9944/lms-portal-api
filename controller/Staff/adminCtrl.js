const AsyncHandler = require("express-async-handler");
const Admin = require("../../model/Staff/Admin");
const generateToken = require("../../utils/generateToken");
const { haspassword, isPassMatched } = require("../../utils/helpers");

//@desc Register admin
//@route POST /api/admins/register
//@access Private
const register = AsyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  const foundUser = await Admin.findOne({ email });
  if (foundUser) {
    return res.status(400).json({ message: "Admin Already Exists" }); // Stop execution
  }
  //Hash password

  const user = await Admin.create({
    name,
    email,
    password: await haspassword(password),
  });
  res.status(201).json({
    status: "success",
    data: user,
    message: "Admin Register Successfully",
  });
});

//@desc Login admin
//@route POST /api/admins/login
//@access Private
const loginAdminCtrl = AsyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await Admin.findOne({ email });
  if (!user) {
    return res.json({ message: "Invalid login Credential" });
  }
  //verify password
  const isMatched = await isPassMatched(password, user.password);
  if (!isMatched) {
    return res.json({ message: "Invalid login crendential" });
  } else {
    return res.json({
      data: generateToken(user._id),
      message: "Admin logged in successfully",
    });
  }
});

//@desc get all admin
//@route GET /api/admins
//@access Private
const getAlladminsCtrl = AsyncHandler(async (req, res) => {
  const admin = await Admin.find();
  res.status(200).json({
    status: "success",
    message: "Admin fetched successfully",
    data: admin,
  });
});

//@desc Get admin profile
//@route GET /api/admins/:id
//@access Private
const getProfileAdminCtrl = AsyncHandler(async (req, res) => {
  const admin = await Admin.findById(req.userAuth._id)
    .select("-password -createdAt -updatedAt")
    .populate("academicYears"); // works now

  if (!admin) {
    throw new Error("Admin not Found");
  }

  res.status(200).json({
    status: "success",
    data: admin,
    message: "Admin Profile Fetch Successfully",
  });
});

//@desc Get Update admin
//@route PUT /api/admins/:id
//@access Private
const updateAdminCtrl = AsyncHandler(async (req, res) => {
  const { email, name, password } = req.body;
  //if email is taken
  const emailExist = await Admin.findOne({ email });
  if (emailExist) {
    throw new Error("This email is taken/exist");
  } else {
    //check if user is updating password
    if (password) {
      //update
      const admin = await Admin.findOneAndUpdate(
        req.userAuth._id,
        {
          email,
          name,
          password: await haspassword(password),
        },
        {
          new: true, //get Updated Data
          runValidators: true,
        }
      );
      res.status(200).json({
        status: "success",
        data: admin,
        message: "Admin Update successfully",
      });
    } else {
      //update
      const admin = await Admin.findOneAndUpdate(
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
        data: admin,
        message: "Admin Update successfully",
      });
    }
  }
});

//@desc Get single admin
//@route delete /api/admins/:id
//@access Private
const deleteAdminCtrl = (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: "Delete successfully",
    });
  } catch (error) {
    res.json({
      status: "failed",
      error: error.message,
    });
  }
};

//@desc Get single admin
//@route PUT /api/admins/suspend/teacher/:id
//@access Private
const adminSuspendedTeacherCtrl = (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: "Admin suspended teacher",
    });
  } catch (error) {
    res.json({
      status: "failed",
      error: error.message,
    });
  }
};

//@desc Get single admin
//@route PUT /api/admins/unsuspend/teacher/:id
//@access Private
const adminUnsuspendedteacherCtrl = (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: "Admin unsuspended teacher",
    });
  } catch (error) {
    res.json({
      status: "failed",
      error: error.message,
    });
  }
};

//@desc Get single admin
//@route PUT /api/admins/withdraw/teacher/:id
//@access Private
const adminWithdrawingTeacherCtrl = (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: "Admin withdraw teacher",
    });
  } catch (error) {
    res.json({
      status: "failed",
      error: error.message,
    });
  }
};

//@desc Get single admin
//@route PUT /api/admins/unwithdraw/teacher/:id
//@access Private
const adminUnWithdrawingTeacherCtrl = (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: "Admin Unwithdraw teacher",
    });
  } catch (error) {
    res.json({
      status: "failed",
      error: error.message,
    });
  }
};

//@desc Get single admin
//@route PUT /api/admins/publish/exam/:id
//@access Private
const adminPublishExamResultCtrl = (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: "Admin publish exam",
    });
  } catch (error) {
    res.json({
      status: "failed",
      error: error.message,
    });
  }
};

//@desc Get single admin
//@route PUT /api/admins/unpublish/exam/:id
//@access Private
const adminUnpublishExamResultCtrl = (req, res) => {
  try {
    res.status(200).json({
      status: "success",
      data: "Admin publish exam",
    });
  } catch (error) {
    res.json({
      status: "failed",
      error: error.message,
    });
  }
};
module.exports = {
  register,
  loginAdminCtrl,
  getAlladminsCtrl,
  getProfileAdminCtrl,
  updateAdminCtrl,
  deleteAdminCtrl,
  adminSuspendedTeacherCtrl,
  adminUnsuspendedteacherCtrl,
  adminWithdrawingTeacherCtrl,
  adminUnWithdrawingTeacherCtrl,
  adminPublishExamResultCtrl,
  adminUnpublishExamResultCtrl,
};
