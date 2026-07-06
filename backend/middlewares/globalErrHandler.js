export const globalErrHandler = (err, req, res, next) => {
  //stack
  //message
  const stack = err?.stack;
  const status = err?.statusCode ? err?.statusCode : 500;
  const message = err?.message;
  res.status(status).json({
    stack,
    message,
  });
};
// not found error handler 404
export const notFound = (req, res, next) => {
  const err = new Error("page not found !!!");
  next(err);
};
