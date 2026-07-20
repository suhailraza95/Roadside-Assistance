const Ajv = require("ajv");
const addFormats = require("ajv-formats");

const ajv = new Ajv({
  allErrors: true,
});

addFormats(ajv);

const validateDto = (schemaOrValidator) => {
  let ajvValidate;

  // Old schemas may already export a compiled function
  if (typeof schemaOrValidator === "function") {
    ajvValidate = schemaOrValidator;
  }

  // New schemas export a plain AJV schema object
  else if (
    schemaOrValidator &&
    typeof schemaOrValidator === "object"
  ) {
    ajvValidate = ajv.compile(schemaOrValidator);
  }

  // Invalid import or missing export
  else {
    throw new Error(
      "Invalid validation schema supplied to validateDto"
    );
  }

  return (req, res, next) => {
    const isValid = ajvValidate(req.body);

    if (!isValid) {
      const errorMessage =
        ajvValidate.errors
          ?.map((error) => {
            const field =
              error.instancePath ||
              error.params?.missingProperty ||
              "request";

            return `${field} ${error.message}`;
          })
          .join(", ") ||
        "Request validation failed";

      res.status(400);
      return next(new Error(errorMessage));
    }

    next();
  };
};

module.exports = validateDto;