const asyncHandler = require(
  "express-async-handler"
);
const mongoose = require("mongoose");

const Vehicle = require(
  "../models/vehicleModel"
);

const Policy = require(
  "../models/policyModel"
);

const PolicyPlan = require(
  "../models/policyPlanModel"
);

/**
 * @desc Get policy options for selected vehicle
 * @route GET /api/user-setup/vehicle/:vehicleId/policy-options
 * @access Private
 */
const getPolicyOptions = asyncHandler(
  async (req, res) => {
    const userId = req.user.id;
    const { vehicleId } = req.params;

    const vehicle = await Vehicle.findOne({
      _id: vehicleId,
      userId,
    });

    if (!vehicle) {
      res.status(404);
      throw new Error(
        "Vehicle not found or does not belong to you"
      );
    }

    const existingPolicy =
      await Policy.findOne({
        userId,
        vehicleId,
        status: "ACTIVE",
        expiryDate: {
          $gte: new Date(),
        },
      })
        .populate("policyPlanId")
        .populate("vehicleId");

    if (existingPolicy) {
      return res.status(200).json({
        hasPolicy: true,
        message:
          "This vehicle already has an active policy",
        policy: existingPolicy,
      });
    }


    const policyPlans =
      await PolicyPlan.find({
        vehicleType: vehicle.vehicleType,
        isActive: true,
      }).sort({
        price: 1,
      });

    return res.status(200).json({
      hasPolicy: false,
      message:
        "No active policy found. Select a policy plan to purchase.",
      vehicle: {
        id: vehicle._id,
        vehicleNumber:
          vehicle.vehicleNumber,
        vehicleType:
          vehicle.vehicleType,
        brand: vehicle.brand,
        model: vehicle.model,
        fuelType: vehicle.fuelType,
      },
      availablePolicyPlans:
        policyPlans,
    });
  }
);

/**
 * @desc Purchase policy and automatically link it to vehicle
 * @route POST /api/user/policy/purchase
 * @access Private
 */
const purchasePolicy = asyncHandler(async (req, res) => {
  const userId = req.user.id;

  const {
    vehicleId,
    policyPlanId,
  } = req.body;

  // Check vehicle ownership
  const vehicle = await Vehicle.findOne({
    _id: vehicleId,
    userId,
  });

  if (!vehicle) {
    res.status(404);
    throw new Error(
      "Vehicle not found or does not belong to you"
    );
  }

  // Find selected active policy plan
  const policyPlan = await PolicyPlan.findOne({
    _id: policyPlanId,
    isActive: true,
  });

  if (!policyPlan) {
    res.status(404);
    throw new Error(
      "Policy plan not found or inactive"
    );
  }

  // Make sure plan category matches vehicle category
  if (
    policyPlan.vehicleType !==
    vehicle.vehicleType
  ) {
    res.status(400);
    throw new Error(
      "Selected policy plan is not available for this vehicle type"
    );
  }

  // Check for an existing active policy
  const existingPolicy = await Policy.findOne({
    userId,
    vehicleId,
    status: "ACTIVE",
    expiryDate: {
      $gte: new Date(),
    },
  });

  if (existingPolicy) {
    res.status(400);
    throw new Error(
      "This vehicle already has an active policy"
    );
  }

  const startDate = new Date();

  const expiryDate = new Date(startDate);

  expiryDate.setMonth(
    expiryDate.getMonth() +
      policyPlan.durationInMonths
  );

  const policyNumber =
    `POL-${Date.now()}`;

  const policy = await Policy.create({
    userId,
    vehicleId,
    policyPlanId,
    policyNumber,
    providerName:
      policyPlan.providerName,
    startDate,
    expiryDate,
    status: "ACTIVE",
  });

  const purchasedPolicy =
    await Policy.findById(policy._id)
      .populate("vehicleId")
      .populate("policyPlanId");

  res.status(201).json({
    message:
      "Policy purchased and linked to vehicle successfully",
    policy: purchasedPolicy,
  });
});

module.exports = {
  getPolicyOptions,
  purchasePolicy,
};