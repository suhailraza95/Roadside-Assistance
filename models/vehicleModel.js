const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    policyId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Policy",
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
      enum: ["car", "bike", "scooter", "truck"],
      required: true,
    },

    brand: String,
    model: String,
    fuelType: {
      type: String,
      enum: ["petrol", "diesel", "cng", "electric"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vehicle", vehicleSchema);