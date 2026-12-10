const errorResponder = (err, req, res, next) => {
  res.header('Content-Type', 'application/json');
  res.status(err.statusCode || 500).send(err.message);
};

module.exports = { errorResponder };
