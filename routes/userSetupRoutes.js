const express = require("express");
const router = express.Router();


const validateDto = require("../middleware/validate-dto");

const vehicleREQSchema = require("../schema/request-schema/vehicle-Schema");
const policyREQSchema = require("../schema/request-schema/policy-Schema");
const protect = require("../middleware/authMiddleware");

const { addVehicle } = require("../controllers/vehicleController");
const { linkPolicy } = require("../controllers/policyController");


router.post("/vehicle",
    protect,
    validateDto(vehicleREQSchema),
     addVehicle);

router.post("/policy",
    protect,
    validateDto(policyREQSchema),
     linkPolicy);

module.exports = router;