const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const User = require("../models/userModel");

/**
 * @desc Verify Email
 * @route GET /api/email/verify-email
 */
const verifyEmail = asyncHandler(async (req, res) => {
  const { token } = req.query;

  if (!token) {
    res.status(400);
    throw new Error("Token is required");
  }

  let decoded;

  try {
    decoded = jwt.verify(
      token,
      process.env.JWT_EMAIL_VERIFY_SECRET
    );
  } catch (error) {
    res.status(400);
    throw new Error(
      "Invalid or expired verification link"
    );
  }

  const user = await User.findById(
    decoded.id
  );

  if (!user || user.isDeleted) {
    res.status(404);
    throw new Error("User not found");
  }

  if (user.isEmailVerified) {
    return res.status(200).json({
      success: true,
      message: "Email already verified",
    });
  }

  user.isEmailVerified = true;

  await user.save();

  res.status(200).json({
    success: true,
    message: "Email verified successfully",
  });
});

module.exports = {
  verifyEmail,
};