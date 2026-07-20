const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    vehicleNumber: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
    },

    vehicleType: {
  type: String,
  enum: ["BIKE", "SCOOTY", "CAR", "SUV"],
  required: true,
  uppercase: true,
},

    brand: String,
    model: String,
    fuelType: {
      type: String,
      enum: [
    "PETROL",
    "DIESEL",
    "CNG",
    "ELECTRIC",
    "HYBRID",
  ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);