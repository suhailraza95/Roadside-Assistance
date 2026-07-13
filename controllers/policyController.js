const asyncHandler = require("express-async-handler");
const Policy = require("../models/policyModel");

const linkPolicy = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const { policyNumber } = req.body;

  //console.log("Link policy userId:", userId);

  const existingPolicy = await Policy.findOne({
    userId,
  });

  if (existingPolicy) {
    res.status(400);
    throw new Error("You already have a linked policy");
  }

  const policy = await Policy.create({
    userId,
    policyNumber,
  });

 // console.log("Created policy:", policy);

  res.status(201).json({
    message: "Policy linked successfully",
    policy,
  });
});

module.exports = {
  linkPolicy,
};