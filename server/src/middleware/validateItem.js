// src/middleware/validateItem.js
// ---------------------------------------------------------------
// Custom validation for POST and PUT request bodies.
// ---------------------------------------------------------------

const VALID_CATEGORIES = [
  'Book',
  'Article',
  'Music',
  'Movie',
  'Podcast',
  'Video'
];

const VALID_STATUSES = [
  'Want to',
  'In Progress',
  'Completed'
];

// Helper – returns an error message string or null
const validateField = (field, value, required) => {
  if (required && (value === undefined || value === null || value === '')) {
    return `${field} is required`;
  }

  if (!required && (value === undefined || value === null)) {
    // optional fields – just return null if missing
    return null;
  }

  // title – required, non‑empty string, max 200 chars
  if (field === 'title') {
    if (typeof value !== 'string' || !value.trim()) {
      return 'title must be a non‑empty string';
    }
    if (value.length > 200) {
      return 'title cannot exceed 200 characters';
    }
  }

  // category – required, one of the allowed values
  if (field === 'category') {
    if (!VALID_CATEGORIES.includes(value)) {
      return `category must be one of: ${VALID_CATEGORIES.join(', ')}`;
    }
  }

  // creator – required, non‑empty string
  if (field === 'creator') {
    if (typeof value !== 'string' || !value.trim()) {
      return 'creator must be a non‑empty string';
    }
  }

  // url – optional, must start with http:// or https:// if provided
  if (field === 'url') {
    if (value === '') {
      return null; // empty string is treated as "not provided"
    }
    if (typeof value !== 'string' || !/^https?:\/\/.+/.test(value)) {
      return 'url must start with http:// or https://';
    }
  }

  // status – if present must be one of the allowed values
  if (field === 'status') {
    if (!VALID_STATUSES.includes(value)) {
      return `status must be one of: ${VALID_STATUSES.join(', ')}`;
    }
  }

  // rating – optional number between 1 and 5
  if (field === 'rating') {
    if (typeof value !== 'number' || isNaN(value) || value < 1 || value > 5) {
      return 'rating must be a number between 1 and 5';
    }
  }

  // tags – optional array, max 50 items, no case-insensitive duplicates
  if (field === 'tags') {
    if (!Array.isArray(value)) {
      return 'tags must be an array';
    }
    if (value.length > 50) {
      return 'tags cannot contain more than 50 items';
    }
    const lowerCased = value.map(v => v.toLowerCase());
    const unique = new Set(lowerCased);
    if (unique.size !== lowerCased.length) {
      return 'tags must not contain duplicate values (case-insensitive)';
    }
  }

  return null; // no error
};

module.exports = (req, res, next) => {
  const body = req.body;

  const errors = [];

  const checks = [
    ['title', true],
    ['category', true],
    ['creator', true],
    ['url', false],
    ['status', false],
    ['rating', false],
    ['tags', false],
  ];

  for (const [field, required] of checks) {
    const err = validateField(field, body[field], required);
    if (err) errors.push(err);
  }

  // If any validation failed → respond 400
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Invalid request body',
      details: errors, // array of specific messages
    });
  }

  next();
};
