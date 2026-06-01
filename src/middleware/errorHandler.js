module.exports = function (err, req, res, next) {
  console.error(err.stack || err.message || err);
  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    error: err.message || 'Internal Server Error',
  });
};
