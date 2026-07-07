const ajvInstance = require("../../config/ajv-Instance");

const verifyOtpREQSchema = {
  type: "object",

  properties: {
    phone: {
      type: "string",
      minLength: 10,
      maxLength: 10,
      pattern: "^[0-9]{10}$",
    },

    otp: {
      type: "string",
      minLength: 6,
      maxLength: 6,
      pattern: "^[0-9]{6}$",
    },
  },

  required: ["phone", "otp"],

  additionalProperties: false,
};

module.exports = ajvInstance.compile(verifyOtpREQSchema);