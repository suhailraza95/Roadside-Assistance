const express = require("express");

const router = express.Router();

const {
  createRescueTicket,
  getMyRescueTickets,
  getMyRescueTicketById,
  getWaitingRescueTickets,
  assignRescueEmployee,
  getAssignedRescueTickets,
} = require(
  "../controllers/rescueTicketController"
);

const protect = require(
  "../middleware/authMiddleware"
);

const validateDto = require(
  "../middleware/validate-dto"
);

const createRescueTicketREQSchema =
  require(
    "../schema/request-schema/create-rescue-ticket-schema"
  );

  router.get(
  "/waiting",
  getWaitingRescueTickets
);

router.get(
  "/assigned/:employeeId",
  getAssignedRescueTickets
);


router.get(
  "/my-tickets",
  protect,
  getMyRescueTickets
);

router.patch(
  "/:ticketId/assign",
  assignRescueEmployee,
);

router.get(
  "/:ticketId",
  protect,
  getMyRescueTicketById
);

router.post(
  "/",
  protect,
  validateDto(
    createRescueTicketREQSchema
  ),
  createRescueTicket
);


module.exports = router;