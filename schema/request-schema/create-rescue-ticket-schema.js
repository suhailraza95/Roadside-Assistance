const createRescueTicketREQSchema = {
  type: "object",

  properties: {
    vehicleId: {
      type: "string",
      pattern: "^[a-fA-F0-9]{24}$",
    },

    issueType: {
      type: "string",
      minLength: 3,
      maxLength: 50,
    },

    description: {
      type: "string",
      minLength: 5,
      maxLength: 500,
    },

    latitude: {
      type: "number",
      minimum: -90,
      maximum: 90,
    },

    longitude: {
      type: "number",
      minimum: -180,
      maximum: 180,
    },

    address: {
      type: "string",
      minLength: 3,
      maxLength: 300,
    },
  },

  required: [
    "vehicleId",
    "issueType",
    "description",
    "latitude",
    "longitude",
    "address",
  ],

  additionalProperties: false,
};

module.exports = createRescueTicketREQSchema;