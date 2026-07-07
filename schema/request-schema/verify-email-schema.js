const ajvInstance = require("../../config/ajv-Instance");

const verifyEmailREQSchema = {
  type: "object",

  properties: {
    email: {
      type: "string",
      format: "email",
    },

    otp: {
      type: "string",
      pattern: "^[0-9]{6}$",
    },
  },

  required: [
    "email",
    "otp",
  ],

  additionalProperties: false,
};

module.exports =
  ajvInstance.compile(
    verifyEmailREQSchema
  );