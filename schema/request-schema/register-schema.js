const ajvInstance = require("../../config/ajv-Instance");

const registerREQSchema = {
  type: "object",

  properties: {
    fullName: {
      type: "string",
      minLength: 3,
      maxLength: 50,
    },

    email: {
      type: "string",
      format: "email",
    },

    phone: {
      type: "string",
      pattern: "^[6-9][0-9]{9}$",
    },

    password: {
      type: "string",
      minLength: 8,
    },

    role: {
      type: "string",
      enum: ["customer", "driver", "admin"],
    },

    privacyPolicyConsent: {
      type: "boolean",
    },

    termsOfServiceConsent: {
      type: "boolean",
    },

    marketingConsent: {
      type: "boolean",
    },

    aiProcessingConsent: {
      type: "boolean",
    },
  },

  required: [
    "fullName",
    "email",
    "phone",
    "password",
    "role",
    "privacyPolicyConsent",
    "termsOfServiceConsent",
    "marketingConsent",
    "aiProcessingConsent",
  ],

  additionalProperties: false,
};

module.exports = ajvInstance.compile(registerREQSchema);