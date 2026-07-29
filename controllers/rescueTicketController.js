const asyncHandler = require(
  "express-async-handler"
);

const Vehicle = require(
  "../models/vehicleModel"
);

const Policy = require(
  "../models/policyModel"
);

const RescueTicket = require(
  "../models/rescueTicketModel"
);
const {
  generateCustomerLocationMapUrl,
} = require(
  "../utils/geoapifyMapHelper"
);

const smsService = require(
  "../services/smsService"
);

/**
 * @desc Create rescue ticket
 * @route POST /api/user/rescue
 * @access Private
 */
const createRescueTicket = asyncHandler(
  async (req, res) => {
    const userId = req.user.id;

    const {
      vehicleId,
      issueType,
      description,
      latitude,
      longitude,
      address,
    } = req.body;

    // 1. Check vehicle belongs to logged-in user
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

    // 2. Check vehicle has active policy
    const activePolicy = await Policy.findOne({
      userId,
      vehicleId,
      status: "ACTIVE",
      expiryDate: {
        $gte: new Date(),
      },
    });

    if (!activePolicy) {
      res.status(400);

      throw new Error(
        "An active policy is required to request rescue assistance"
      );
    }

    // 3. Prevent multiple active tickets
    const existingTicket =
      await RescueTicket.findOne({
        userId,
        vehicleId,
        status: {
          $in: [
            "WAITING_FOR_CUSTOMER_CARE",
            "ASSIGNED_TO_RESCUE",
            "RESCUE_ACCEPTED",
            "ON_THE_WAY",
          ],
        },
      });

    if (existingTicket) {
      res.status(400);

      throw new Error(
        "An active rescue ticket already exists for this vehicle"
      );
    }

    // 4. Generate ticket number
    const ticketNumber =
      `RES-${Date.now()}-${Math.floor(
        1000 + Math.random() * 9000
      )}`;

    // 5. Create ticket
    const rescueTicket =
      await RescueTicket.create({
        ticketNumber,
        userId,
        vehicleId,
        policyId: activePolicy._id,
        issueType:
          issueType.trim().toUpperCase(),
        description: description.trim(),

        location: {
          latitude,
          longitude,
          address: address.trim(),
        },

        status:
          "WAITING_FOR_CUSTOMER_CARE",
      });

    const createdTicket =
      await RescueTicket.findById(
        rescueTicket._id
      )
        .populate(
          "vehicleId",
          "vehicleNumber vehicleType brand model fuelType"
        )
        .populate(
          "policyId",
          "policyNumber providerName startDate expiryDate status"
        );

    res.status(201).json({
      message:
        "Rescue ticket created successfully",
      rescueTicket: createdTicket,
    });
  }
);

/**
 * @desc Get logged-in user's rescue tickets
 * @route GET /api/user/rescue/my-tickets
 * @access Private
 */
const getMyRescueTickets = asyncHandler(
  async (req, res) => {
    const tickets = await RescueTicket.find({
      userId: req.user.id,
    })
      .populate(
        "vehicleId",
        "vehicleNumber vehicleType brand model fuelType"
      )
      .populate(
        "policyId",
        "policyNumber providerName startDate expiryDate status"
      )
      .sort({
        createdAt: -1,
      });

    res.status(200).json({
      count: tickets.length,
      rescueTickets: tickets,
    });
  }
);

/**
 * @desc Get one rescue ticket
 * @route GET /api/user/rescue/:ticketId
 * @access Private
 */
const getMyRescueTicketById = asyncHandler(
  async (req, res) => {
    const ticket = await RescueTicket.findOne({
      _id: req.params.ticketId,
      userId: req.user.id,
    })
      .populate(
        "vehicleId",
        "vehicleNumber vehicleType brand model fuelType"
      )
      .populate(
        "policyId",
        "policyNumber providerName startDate expiryDate status"
      );

    if (!ticket) {
      res.status(404);

      throw new Error(
        "Rescue ticket not found"
      );
    }

    res.status(200).json({
      rescueTicket: ticket,
    });
  }
);

/**
 * @desc Get all waiting rescue tickets
 * @route GET /api/internal/rescue/waiting
 * @access Internal
 */
const getWaitingRescueTickets = asyncHandler(
  async (req, res) => {
    const tickets = await RescueTicket.find({
      status: "WAITING_FOR_CUSTOMER_CARE",
    })
      .populate(
        "userId",
        "fullName email phone"
      )
      .populate(
        "vehicleId",
        "vehicleNumber vehicleType brand model fuelType"
      )
      .populate(
        "policyId",
        "policyNumber providerName startDate expiryDate status"
      )
      .sort({
        createdAt: 1,
      });

    res.status(200).json({
      count: tickets.length,
      rescueTickets: tickets,
    });
  }
);

/**
 * @desc Assign rescue employee to a ticket
 * @route PATCH /api/user/rescue/:ticketId/assign
 * @access Internal
 */
const assignRescueEmployee = asyncHandler(
  async (req, res) => {
    const { ticketId } = req.params;

    const {
      rescueEmployeeId,
      customerCareEmployeeId,
       rescueEmployeeName,
  rescueEmployeePhone,
    } = req.body;

    const ticket = await RescueTicket.findById(
      ticketId
    );

    if (!ticket) {
      res.status(404);
      throw new Error(
        "Rescue ticket not found"
      );
    }

    if (
      ticket.status !==
      "WAITING_FOR_CUSTOMER_CARE"
    ) {
      res.status(400);
      throw new Error(
        "This ticket cannot be assigned in its current status"
      );
    }

  const customerLatitude =
  ticket.location.latitude;

const customerLongitude =
  ticket.location.longitude;

const locationMapImageUrl =
  generateCustomerLocationMapUrl(
    customerLatitude,
    customerLongitude
  );

ticket.assignedCustomerCareId =
  customerCareEmployeeId;

ticket.assignedRescueEmployeeId =
  rescueEmployeeId;

ticket.location.locationMapImageUrl =
  locationMapImageUrl;

ticket.assignedRescueEmployeeDetails = {
  name: rescueEmployeeName,
  phone: rescueEmployeePhone,
};

ticket.status =
  "ASSIGNED_TO_RESCUE";

ticket.assignedAt = new Date();

await ticket.save();

const populatedTicket =
  await RescueTicket.findById(
    ticket._id
  )
    .populate(
      "userId",
      "fullName phone"
    )
    .populate(
      "vehicleId",
      "vehicleNumber vehicleType brand model"
    );

//     console.log(
//   "Sending rescue assignment SMS to:",
//   populatedTicket.userId.phone
// );

// console.log(
//   "Rescue employee details:",
//   {
//     name: rescueEmployeeName,
//     phone: rescueEmployeePhone,
//     ticketNumber:
//       populatedTicket.ticketNumber,
//   }
// );

    try {
  await smsService.sendRescueAssignedSms(
    populatedTicket.userId.phone,
    rescueEmployeeName,
    rescueEmployeePhone,
    populatedTicket.ticketNumber
  );
} catch (smsError) {
  console.error(
    "Rescue assignment SMS failed:",
    smsError.message
  );
}

res.status(200).json({
  message:
    "Rescue employee assigned successfully and customer notified",
  rescueTicket: populatedTicket,
});
  }
);

/**
 * @desc Get tickets assigned to a rescue employee
 * @route GET /api/user/rescue/assigned/:employeeId
 * @access Internal
 */
const getAssignedRescueTickets = asyncHandler(
  async (req, res) => {
    const { employeeId } = req.params;

    const tickets = await RescueTicket.find({
      assignedRescueEmployeeId: employeeId,

      status: {
        $in: [
          "ASSIGNED_TO_RESCUE",
          "RESCUE_ACCEPTED",
          "ON_THE_WAY",
        ],
      },
    })
      .populate(
        "userId",
        "fullName phone email"
      )
      .populate(
        "vehicleId",
        "vehicleNumber vehicleType brand model fuelType"
      )
      .populate(
        "policyId",
        "policyNumber providerName expiryDate status"
      )
      .sort({
        assignedAt: -1,
      });

    res.status(200).json({
      count: tickets.length,
      rescueTickets: tickets,
    });
  }
);

module.exports = {
  createRescueTicket,
  getMyRescueTickets,
  getMyRescueTicketById,
  getWaitingRescueTickets,
  assignRescueEmployee,
  getAssignedRescueTickets,
};