const VALID_STATUSES = ["Want to", "In Progress", "Completed"];

const validateField = (field, value, required) => {
  if (required && (value === undefined || value === null || value === "")) {
    return `${field} is required`;
  }

  if (!required && (value === undefined || value === null)) {
    return null;
  }

  if (field === "title") {
    if (typeof value !== "string" || !value.trim()) {
      return "title must be a non-empty string";
    }
    if (value.length > 200) {
      return "title cannot exceed 200 characters";
    }
  }

  // Custom category names are now allowed.
  if (field === "category") {
    if (typeof value !== "string" || !value.trim()) {
      return "category must be a non-empty string";
    }
    if (value.trim().length > 50) {
      return "category cannot exceed 50 characters";
    }
  }

  // Creator is optional.
  if (field === "creator" && typeof value !== "string") {
    return "creator must be a string";
  }

  if (field === "url") {
    if (value === "") return null;

    if (typeof value !== "string" || !/^https?:\/\/.+/.test(value)) {
      return "url must start with http:// or https://";
    }
  }

  if (field === "status" && !VALID_STATUSES.includes(value)) {
    return `status must be one of: ${VALID_STATUSES.join(", ")}`;
  }

  if (field === "rating") {
    if (
      typeof value !== "number" ||
      !Number.isFinite(value) ||
      value < 1 ||
      value > 5
    ) {
      return "rating must be a number between 1 and 5";
    }
  }

  if (field === "tags") {
    if (!Array.isArray(value)) {
      return "tags must be an array";
    }

    if (value.length > 50) {
      return "tags cannot contain more than 50 items";
    }

    if (value.some((tag) => typeof tag !== "string")) {
      return "tags must contain only strings";
    }

    const normalized = value.map((tag) => tag.trim().toLowerCase());

    if (new Set(normalized).size !== normalized.length) {
      return "tags must not contain duplicate values";
    }
  }

  return null;
};

module.exports = (req, res, next) => {
  const body = req.body;
  const errors = [];

  const checks = [
    ["title", true],
    ["category", true],
    ["creator", false],
    ["url", false],
    ["status", false],
    ["rating", false],
    ["tags", false],
  ];

  for (const [field, required] of checks) {
    const error = validateField(field, body[field], required);
    if (error) errors.push(error);
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid request body",
      details: errors,
    });
  }

  next();
};
