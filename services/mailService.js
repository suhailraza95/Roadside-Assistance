const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendWelcomeEmail = async (email, fullName) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "🎉 Welcome to the RSA Family!",
    text: `
Hi ${fullName},

🎉 Welcome to the RSA Family!

Your phone number has been successfully verified, and your RSA account is now active.

We're delighted to have you with us and look forward to providing you with reliable roadside assistance whenever you need it.

With your RSA account, you can:

• Request roadside assistance quickly.
• Connect with nearby service providers.
• Enjoy a secure and seamless experience.

Thank you for choosing RSA.

We wish you safe and hassle-free journeys!

Best regards,

The RSA Team

---
This is an automated email. Please do not reply to this email.
`,
  });
};

const sendOtpEmail = async (
  email,
  otp
) => {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "OTP Verification",
    text: `
Your OTP is: ${otp}

This OTP is valid for 10 minutes.

If you did not request this OTP, please ignore this email.

Regards,
RSA Team
`,
  });
};

module.exports = {
  sendWelcomeEmail,
  sendOtpEmail,
};