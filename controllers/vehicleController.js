const asyncHandler = require(
  "express-async-handler"
);

const Vehicle = require(
  "../models/vehicleModel"
);

/**
 * @desc Add a new vehicle
 * @route POST /api/user-setup/vehicle
 * @access Private
 */
const addVehicle = asyncHandler(
  async (req, res) => {
    const userId = req.user.id;

    const {
      vehicleNumber,
      vehicleType,
      brand,
      model,
      fuelType,
    } = req.body;

    const existingVehicle =
      await Vehicle.findOne({
        vehicleNumber:
          vehicleNumber.toUpperCase(),
      });

    if (existingVehicle) {
      res.status(400);
      throw new Error(
        "Vehicle already exists"
      );
    }

    const vehicle = await Vehicle.create({
      userId,
      vehicleNumber,
      vehicleType,
      brand,
      model,
      fuelType,
    });

    res.status(201).json({
      message:
        "Vehicle added successfully",
      vehicle,
    });
  }
);

/**
 * @desc Get logged-in user's vehicles
 * @route GET /api/user-setup/vehicles
 * @access Private
 */
const getMyVehicles = asyncHandler(
  async (req, res) => {
    const vehicles = await Vehicle.find({
      userId: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      count: vehicles.length,
      vehicles,
    });
  }
);

module.exports = {
  addVehicle,
  getMyVehicles,
};