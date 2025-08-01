
function responseHandler(req, res, next) {
  res.success = function(data, message = 'Operation successful') {
    res.status(200).json({
      success: true,
      message: message,
      data: data,
    });
  };
  next();
}

module.exports = responseHandler;