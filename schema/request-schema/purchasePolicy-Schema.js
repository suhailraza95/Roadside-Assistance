const purchasePolicyREQSchema = {
  type: "object",

  properties: {
    vehicleId: {
      type: "string",
      minLength: 24,
      maxLength: 24,
      pattern: "^[a-fA-F0-9]{24}$",
    },

    policyPlanId: {
      type: "string",
      minLength: 24,
      maxLength: 24,
      pattern: "^[a-fA-F0-9]{24}$",
    },
  },

  required: [
    "vehicleId",
    "policyPlanId",
  ],

  additionalProperties: false,
};

module.exports = purchasePolicyREQSchema;