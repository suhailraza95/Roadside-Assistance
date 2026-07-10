const jwt = require("jsonwebtoken");

const generateEmailVerifyToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_EMAIL_VERIFY_SECRET,
    {
      expiresIn: "1d",
    }
  );
};

module.exports = generateEmailVerifyToken;