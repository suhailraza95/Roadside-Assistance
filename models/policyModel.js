const mongoose = require("mongoose");

const policySchema = new mongoose.Schema(
  {
    // Logged-in customer who purchased the policy
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Vehicle for which this policy was purchased
    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },

    // Policy option selected by the customer
    policyPlanId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "PolicyPlan",
      required: true,
    },

    // Automatically generated after purchase
    policyNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    providerName: {
      type: String,
      required: true,
      trim: true,
    },

    startDate: {
      type: Date,
      required: true,
    },

    expiryDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "EXPIRED", "CANCELLED"],
      default: "ACTIVE",
    },
  },
  {
    timestamps: true,
  }
);

// One vehicle should not have more than one active policy
policySchema.index(
  {
    vehicleId: 1,
    status: 1,
  },
  {
    unique: true,
    partialFilterExpression: {
      status: "ACTIVE",
    },
  }
);

module.exports = mongoose.model(
  "Policy",
  policySchema
);