const asyncHandler = require("express-async-handler");

const Vehicle = require("../models/vehicleModel");
const Policy = require("../models/policyModel");

const addVehicle = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const {
    vehicleNumber,
    vehicleType,
    brand,
    model,
    fuelType,
  } = req.body;

  //console.log("Add vehicle userId:", userId);

  const policy = await Policy.findOne({
    userId,
  });

  //console.log("Policy found:", policy);

  if (!policy) {
    res.status(400);
    throw new Error("Please link your policy first");
  }

  const vehicle = await Vehicle.create({
    userId,
    policyId: policy._id,
    vehicleNumber,
    vehicleType,
    brand,
    model,
    fuelType,
  });

  res.status(201).json({
    message: "Vehicle added successfully",
    vehicle,
  });
});

module.exports = {
  addVehicle,
};