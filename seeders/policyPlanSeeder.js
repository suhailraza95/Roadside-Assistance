const mongoose = require("mongoose");
const dotenv = require("dotenv");

const PolicyPlan = require(
  "../models/policyPlanModel"
);

// Load environment variables
dotenv.config({
  path: ".env.development",
});

const policyPlans = [
  // =========================
  // BIKE POLICIES
  // =========================
  {
    planName: "Basic Bike Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "BIKE",
    price: 1000,
    coverageAmount: 50000,
    durationInMonths: 12,
    description:
      "Basic protection and roadside assistance for bikes.",
    features: [
      "Roadside assistance",
      "Flat tyre support",
      "Battery assistance",
      "Basic towing support",
    ],
    isActive: true,
  },

  {
    planName: "Standard Bike Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "BIKE",
    price: 1800,
    coverageAmount: 100000,
    durationInMonths: 12,
    description:
      "Standard bike protection with accident and theft coverage.",
    features: [
      "Roadside assistance",
      "Accident coverage",
      "Theft coverage",
      "Flat tyre support",
      "Towing support",
    ],
    isActive: true,
  },

  {
    planName: "Premium Bike Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "BIKE",
    price: 2800,
    coverageAmount: 200000,
    durationInMonths: 12,
    description:
      "Complete protection with premium roadside support for bikes.",
    features: [
      "Roadside assistance",
      "Accident coverage",
      "Theft coverage",
      "Battery jump-start",
      "Emergency towing",
      "Priority support",
    ],
    isActive: true,
  },

  // =========================
  // SCOOTY POLICIES
  // =========================
  {
    planName: "Basic Scooty Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "SCOOTY",
    price: 900,
    coverageAmount: 40000,
    durationInMonths: 12,
    description:
      "Basic protection and roadside assistance for scooters.",
    features: [
      "Roadside assistance",
      "Flat tyre support",
      "Battery assistance",
      "Basic towing support",
    ],
    isActive: true,
  },

  {
    planName: "Standard Scooty Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "SCOOTY",
    price: 1600,
    coverageAmount: 80000,
    durationInMonths: 12,
    description:
      "Standard scooter protection with accident and theft coverage.",
    features: [
      "Roadside assistance",
      "Accident coverage",
      "Theft coverage",
      "Flat tyre support",
      "Towing support",
    ],
    isActive: true,
  },

  {
    planName: "Premium Scooty Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "SCOOTY",
    price: 2500,
    coverageAmount: 150000,
    durationInMonths: 12,
    description:
      "Complete protection with premium roadside support for scooters.",
    features: [
      "Roadside assistance",
      "Accident coverage",
      "Theft coverage",
      "Battery jump-start",
      "Emergency towing",
      "Priority support",
    ],
    isActive: true,
  },

  // =========================
  // CAR POLICIES
  // =========================
  {
    planName: "Basic Car Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "CAR",
    price: 3500,
    coverageAmount: 200000,
    durationInMonths: 12,
    description:
      "Basic protection and roadside assistance for cars.",
    features: [
      "Roadside assistance",
      "Flat tyre support",
      "Battery jump-start",
      "Basic towing support",
    ],
    isActive: true,
  },

  {
    planName: "Standard Car Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "CAR",
    price: 5500,
    coverageAmount: 500000,
    durationInMonths: 12,
    description:
      "Standard car protection with accident and theft coverage.",
    features: [
      "Roadside assistance",
      "Accident coverage",
      "Theft coverage",
      "Flat tyre support",
      "Emergency towing",
    ],
    isActive: true,
  },

  {
    planName: "Premium Car Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "CAR",
    price: 8500,
    coverageAmount: 1000000,
    durationInMonths: 12,
    description:
      "Complete car protection with premium roadside assistance.",
    features: [
      "Roadside assistance",
      "Accident coverage",
      "Theft coverage",
      "Battery jump-start",
      "Emergency towing",
      "Fuel delivery support",
      "Priority support",
    ],
    isActive: true,
  },

  // =========================
  // SUV POLICIES
  // =========================
  {
    planName: "Basic SUV Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "SUV",
    price: 5000,
    coverageAmount: 300000,
    durationInMonths: 12,
    description:
      "Basic protection and roadside assistance for SUVs.",
    features: [
      "Roadside assistance",
      "Flat tyre support",
      "Battery jump-start",
      "Basic towing support",
    ],
    isActive: true,
  },

  {
    planName: "Standard SUV Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "SUV",
    price: 7500,
    coverageAmount: 700000,
    durationInMonths: 12,
    description:
      "Standard SUV protection with accident and theft coverage.",
    features: [
      "Roadside assistance",
      "Accident coverage",
      "Theft coverage",
      "Flat tyre support",
      "Emergency towing",
    ],
    isActive: true,
  },

  {
    planName: "Premium SUV Protection",
    providerName: "RoadSure Insurance",
    vehicleType: "SUV",
    price: 12000,
    coverageAmount: 1500000,
    durationInMonths: 12,
    description:
      "Complete SUV protection with premium roadside assistance.",
    features: [
      "Roadside assistance",
      "Accident coverage",
      "Theft coverage",
      "Battery jump-start",
      "Emergency towing",
      "Fuel delivery support",
      "Priority support",
    ],
    isActive: true,
  },
];

const seedPolicyPlans = async () => {
  try {
    const mongoUrl =
      process.env.MONGO_URL ||
      process.env.MONGODB_URI;

    if (!mongoUrl) {
      throw new Error(
        "MongoDB connection URL is missing in the .env file"
      );
    }

    await mongoose.connect(mongoUrl);

    console.log("MongoDB connected");

    // Removes old policy plans before inserting new ones
    await PolicyPlan.deleteMany({});

    console.log("Old policy plans removed");

    const createdPlans =
      await PolicyPlan.insertMany(policyPlans);

    console.log(
      `${createdPlans.length} policy plans created successfully`
    );
  } catch (error) {
    console.error(
      "Policy plan seeding failed:",
      error.message
    );

    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();

    console.log("MongoDB connection closed");
  }
};

seedPolicyPlans();