const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");

const User = require("../models/userModel");
const Otp = require("../models/otpModel");
const generateEmailVerifyToken = require("../resources/generateEmailVerifyToken");

const smsService = require("../services/smsService");
const { sendWelcomeEmail, sendEmailVerificationLink } = require("../services/mailService");

const sendOtp = asyncHandler(async (req, res) => {
  const { phone } = req.body;

  if (!phone) {
    res.status(400);
    throw new Error("Phone number is required");
  }

  const user = await User.findOne({
    phone,
    isDeleted: false,
  });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  await Otp.deleteMany({
    userId: user._id,
    purpose: "PHONE_VERIFICATION",
  });

  const otp = Math.floor(
    100000 + Math.random() * 900000
  ).toString();

  const otpHash = await bcrypt.hash(
    otp,
    10
  );

  const expiresAt = new Date(
    Date.now() + 10 * 60 * 1000
  );

  await Otp.create({
    userId: user._id,
    phone: user.phone,
    otpHash,
    purpose: "PHONE_VERIFICATION",
    expiresAt,
  });

  await smsService.sendOtp(
    user.phone,
    otp
  );

  res.status(200).json({
    success: true,
    message: "OTP sent successfully.",
  });
});

const verifyOtp = asyncHandler(async (req, res) => {
  const { phone, otp } = req.body;

  if (!phone || !otp) {
    res.status(400);
    throw new Error(
      "Phone number and OTP are required."
    );
  }

  const user = await User.findOne({
    phone,
    isDeleted: false,
  });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const existingOtp = await Otp.findOne({
    userId: user._id,
    purpose: "PHONE_VERIFICATION",
    isUsed: false,
  }).sort({ createdAt: -1 });

  if (!existingOtp) {
    res.status(404);
    throw new Error("OTP not found");
  }

  if (existingOtp.expiresAt < new Date()) {
    res.status(400);
    throw new Error("OTP has expired");
  }

  if (existingOtp.attempts >= 5) {
    res.status(400);
    throw new Error(
      "Maximum OTP attempts exceeded"
    );
  }

  const isOtpMatched = await bcrypt.compare(
    otp,
    existingOtp.otpHash
  );

  if (!isOtpMatched) {
    existingOtp.attempts += 1;
    await existingOtp.save();

    res.status(400);
    throw new Error("Invalid OTP");
  }

  user.isPhoneVerified = true;
  await user.save();

  existingOtp.isUsed = true;
  await existingOtp.save();

  await sendWelcomeEmail(
    user.email,
    user.fullName
  );

  const emailVerifyToken =
  generateEmailVerifyToken(
    user._id
  );

const verificationLink =
  `${process.env.BASE_URL}/api/auth/verify-email?token=${emailVerifyToken}`;

await sendEmailVerificationLink(
  user.email,
  user.fullName,
  verificationLink
);

  res.status(200).json({
    success: true,
    message:
      "Phone number verified successfully. Welcome to the RSA family!",
  });
});

module.exports = {
  sendOtp,
  verifyOtp,
};