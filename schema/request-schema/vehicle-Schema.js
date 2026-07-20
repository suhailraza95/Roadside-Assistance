const vehicleREQSchema = {
  type: "object",

  properties: {
    vehicleNumber: {
      type: "string",
      minLength: 5,
      maxLength: 20,
    },

    vehicleType: {
      type: "string",
      enum: [
        "BIKE",
        "SCOOTY",
        "CAR",
        "SUV",
      ],
    },

    brand: {
      type: "string",
      minLength: 2,
      maxLength: 50,
    },

    model: {
      type: "string",
      minLength: 1,
      maxLength: 50,
    },

    fuelType: {
      type: "string",
      enum: [
        "PETROL",
        "DIESEL",
        "CNG",
        "ELECTRIC",
        "HYBRID",
      ],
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

module.exports = vehicleREQSchema;