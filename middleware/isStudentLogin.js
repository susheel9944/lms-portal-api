const verifyToken = require("../utils/verifyToken");
const Student = require("../model/Acadmic/Student");

const isStudentLogin = async (req, res, next) => {
  //get token from header
  const headerObj = req.headers;

  // const token = headerObj.authorization.split(" ")[1];
  const token =
    headerObj &&
    headerObj.authorization &&
    headerObj.authorization.split(" ")[1];
  //verify token
  const verifiedToken = verifyToken(token);
  if (verifiedToken) {
    //save the user into req.obj
    //find the admin
    const user = await Student.findById(verifiedToken.id).select(
      "name email role"
    );

    req.userAuth = user;
    next();
  } else {
    const err = new Error("Token expired/invalid");
    next(err);
  }
};

module.exports = isStudentLogin;
