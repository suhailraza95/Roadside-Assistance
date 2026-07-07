const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const validator = require("validator");

const User = require("../models/userModel");
const Otp = require("../models/otpModel");

const { sendOtpEmail } = require("../services/mailService");

/**
 * @desc Forgot Password
 * @route POST /api/password/forgot-password
 */
const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    res.status(400);
    throw new Error("Email is required");
  }

  if (!validator.isEmail(email)) {
    res.status(400);
    throw new Error(
      "Please provide a valid email"
    );
  }

  const user = await User.findOne({
    email,
    isDeleted: false,
  });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  await Otp.deleteMany({
    email,
    purpose: "PASSWORD_RESET",
  });

  const otp = Math.floor(
    100000 + Math.random() * 900000
  ).toString();

  const otpHash = await bcrypt.hash(
    otp,
    10
  );

  await Otp.create({
    userId: user._id,
    email: user.email,
    otpHash,
    purpose: "PASSWORD_RESET",
    expiresAt: new Date(
      Date.now() + 10 * 60 * 1000
    ),
  });

  console.log("Reset OTP:", otp);

  await sendOtpEmail(
    user.email,
    otp
  );

  res.status(200).json({
    success: true,
    message:
      "Password reset OTP sent successfully",
  });
});


/**
 * @desc Reset Password
 * @route POST /api/password/reset-password
 */
const resetPassword = asyncHandler(async (req, res) => {
  const {
    email,
    otp,
    password,
  } = req.body;

  if (
    !email ||
    !otp ||
    !password
  ) {
    res.status(400);
    throw new Error(
      "Email, OTP and password are required"
    );
  }

  if (!validator.isEmail(email)) {
    res.status(400);
    throw new Error(
      "Please provide a valid email"
    );
  }

  if (
    !validator.isStrongPassword(
      password
    )
  ) {
    res.status(400);
    throw new Error(
      "Please provide a strong password"
    );
  }

  const user = await User.findOne({
    email,
    isDeleted: false,
  }).select("+password +refreshToken");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const otpRecord =
    await Otp.findOne({
      email,
      purpose: "PASSWORD_RESET",
      isUsed: false,
    }).sort({
      createdAt: -1,
    });

  if (!otpRecord) {
    res.status(400);
    throw new Error(
      "OTP not found"
    );
  }

  if (
    otpRecord.expiresAt <
    new Date()
  ) {
    res.status(400);
    throw new Error(
      "OTP has expired"
    );
  }

  const isMatch =
    await bcrypt.compare(
      otp,
      otpRecord.otpHash
    );

  if (!isMatch) {
    otpRecord.attempts += 1;

    await otpRecord.save();

    res.status(400);
    throw new Error(
      "Invalid OTP"
    );
  }

  const hashedPassword =
    await bcrypt.hash(
      password,
      10
    );

  user.password =
    hashedPassword;

  user.refreshToken = null;

  await user.save();

  otpRecord.isUsed = true;

  await otpRecord.save();

  await Otp.deleteMany({
    email,
    purpose: "PASSWORD_RESET",
  });

  res.status(200).json({
    success: true,
    message:
      "Password reset successfully",
  });
});

module.exports = {
  forgotPassword,
  resetPassword,
};