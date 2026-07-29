const mongoose = require("mongoose");

const rescueTicketSchema = new mongoose.Schema(
  {
    ticketNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    vehicleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vehicle",
      required: true,
    },

    policyId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Policy",
      required: true,
    },

    issueType: {
      type: String,
      required: true,
      trim: true,
      uppercase: true,
    },

    description: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      latitude: {
        type: Number,
        required: true,
      },

      longitude: {
        type: Number,
        required: true,
      },

      address: {
        type: String,
        required: true,
        trim: true,
      },

      locationMapImageUrl: {
  type: String,
  default: null,
},
    },

    status: {
      type: String,
      enum: [
        "WAITING_FOR_CUSTOMER_CARE",
        "ASSIGNED_TO_RESCUE",
        "RESCUE_ACCEPTED",
        "ON_THE_WAY",
        "COMPLETED",
        "CANCELLED",
      ],
      default: "WAITING_FOR_CUSTOMER_CARE",
    },

    assignedCustomerCareId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    assignedRescueEmployeeId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },

    assignedRescueEmployeeDetails: {
  name: {
    type: String,
    default: null,
  },

  phone: {
    type: String,
    default: null,
  },
},

    assignedAt: {
      type: Date,
      default: null,
    },

    acceptedAt: {
      type: Date,
      default: null,
    },

    onTheWayAt: {
      type: Date,
      default: null,
    },

    completedAt: {
      type: Date,
      default: null,
    },

    cancelledAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "RescueTicket",
  rescueTicketSchema
);