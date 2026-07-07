const ajvInstance = require("../../config/ajv-Instance");

const resetPasswordREQSchema = {
  type: "object",

  properties: {
    email: {
      type: "string",
      format: "email",
    },

    otp: {
      type: "string",
      minLength: 6,
      maxLength: 6,
    },

    password: {
      type: "string",
      minLength: 8,
    },
  },

  required: [
    "email",
    "otp",
    "password",
  ],

  additionalProperties: false,
};

module.exports =
  ajvInstance.compile(
    resetPasswordREQSchema
  );