const ajvInstance = require("../../config/ajv-instance");

const policySchema = {
  type: "object",

  properties: {

    policyNumber: {
      type: "string",
    },

  },

  required: [
    "policyNumber",
  ],

  additionalProperties: false,
};

module.exports = ajvInstance.compile(policySchema);