const { body, query } = require('express-validator');

const addSchoolValidation = [
  body('name').trim().notEmpty().withMessage('name is required').isLength({ max: 255 }),
  body('address').trim().notEmpty().withMessage('address is required').isLength({ max: 500 }),
  body('latitude')
    .notEmpty().withMessage('latitude is required')
    .isFloat({ min: -90, max: 90 }).withMessage('latitude must be between -90 and 90'),
  body('longitude')
    .notEmpty().withMessage('longitude is required')
    .isFloat({ min: -180, max: 180 }).withMessage('longitude must be between -180 and 180')
];

const listSchoolsValidation = [
  query('lat')
    .notEmpty().withMessage('lat is required')
    .isFloat({ min: -90, max: 90 }),
  query('lng')
    .notEmpty().withMessage('lng is required')
    .isFloat({ min: -180, max: 180 })
];

module.exports = { addSchoolValidation, listSchoolsValidation };
