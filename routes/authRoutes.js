const express = require("express");
const router = express.Router();

const {
  register,
  login,
  refreshAccessToken,
  logout,

} = require("../controllers/authController");

const validateDto = require("../middleware/validate-dto");

const registerREQSchema = require("../schema/request-schema/register-schema");
const loginUserREQSchema = require("../schema/request-schema/login-user-schema");
const refreshTokenREQSchema = require("../schema/request-schema/refresh-token-schema");

router.post(
  "/register",
  validateDto(registerREQSchema),
  register
);

router.post("/login",
  validateDto(loginUserREQSchema),
  login);

router.post("/refresh-token", 
  validateDto(refreshTokenREQSchema),
  refreshAccessToken);
  
router.post("/logout", logout);

module.exports = router;