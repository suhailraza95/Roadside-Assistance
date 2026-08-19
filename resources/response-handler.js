class ResponseHandler {
  static sendSuccess(
    res,
    statusCode,
    message,
    data = null
  ) {
    return res.status(statusCode).json({
      status: "success",
      message,
      data,
    });
  }

  static sendFailure(
    res,
    statusCode,
    message,
    data = null
  ) {
    return res.status(statusCode).json({
      status: "failure",
      message,
      data,
    });
  }
}

module.exports = ResponseHandler;