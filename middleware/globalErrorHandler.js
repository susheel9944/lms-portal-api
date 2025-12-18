const globalErrorHandler = (err, req, res, next) => {
  //status
  //message
  //stack
  const stack = err.stack;
  const message = err.message;
  const status = err.status ? err.status : "failed";
  const statusCode = err.statusCode ? err.statusCode : 400;
  res.status(statusCode).json({
    status,
    message,
    stack,
  });
};

//Not Found
const notFoundErr = (req, res, next) => {
  const err = new Error(`Can't find ${req.originalUrl} on the server`);
  next(err);
};
module.exports = { globalErrorHandler, notFoundErr };
