const express = require("express");
const router = express.Router();

const validateDto = require("../middleware/validate-dto");
const protect = require("../middleware/authMiddleware");

const vehicleREQSchema = require(
  "../schema/request-schema/vehicle-Schema"
);

const purchasePolicyREQSchema = require(
  "../schema/request-schema/purchasePolicy-Schema"
);

const {
  addVehicle,
  getMyVehicles,
} = require("../controllers/vehicleController");

const {
  getPolicyOptions,
  purchasePolicy,
} = require("../controllers/policyController");


// Add vehicle
router.post(
  "/vehicle",
  protect,
  validateDto(vehicleREQSchema),
  addVehicle
);


// Get all vehicles of logged-in user
router.get(
  "/vehicles",
  protect,
  getMyVehicles
);


// Show policy plans according to selected vehicle category
router.get(
  "/vehicle/:vehicleId/policy-options",
  protect,
  getPolicyOptions
);


// Buy policy and automatically link it to vehicle
router.post(
  "/policy/purchase",
  protect,
  validateDto(purchasePolicyREQSchema),
  purchasePolicy
);


module.exports = router;