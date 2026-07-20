const path = require("path");
const dotenv = require("dotenv");

const environment =
  process.env.APP_ENV || "development";

const envFile = `.env.${environment}`;

dotenv.config({
  path: path.resolve(
    process.cwd(),
    envFile
  ),
});

console.log(
  `Environment loaded: ${environment}`
);