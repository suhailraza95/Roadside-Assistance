const ajvInstance = require("../../config/ajv-instance");

const vehicleSchema = {
  type: "object",
  properties: {

    vehicleNumber: {
      type: "string",
    },
    vehicleType: {
      type: "string",
      enum: ["car", "bike", "scooter", "truck"],
    },
    brand: {
      type: "string",
    },
    model: {
      type: "string",
    },
    fuelType: {
      type: "string",
      enum: ["petrol", "diesel", "cng", "electric"],
    },
  },
  required: [
    "vehicleNumber",
    "vehicleType",
    "brand",
    "model",
    "fuelType",
  ],
  additionalProperties: false,
};

module.exports = ajvInstance.compile(vehicleSchema);