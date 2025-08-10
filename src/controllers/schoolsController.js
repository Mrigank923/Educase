const { validationResult } = require('express-validator');
const schoolModel = require('../models/schoolModel');

async function addSchool(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, address, latitude, longitude } = req.body;
    const insertedId = await schoolModel.createSchool({ name, address, latitude, longitude });

    return res.status(201).json({
      id: insertedId,
      name,
      address,
      latitude,
      longitude
    });
  } catch (err) {
    next(err);
  }
}

async function listSchools(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const lat = parseFloat(req.query.lat);
    const lng = parseFloat(req.query.lng);
    const rows = await schoolModel.findSchoolsSortedByDistance(lat, lng);

    return res.json({ count: rows.length, data: rows });
  } catch (err) {
    next(err);
  }
}

module.exports = { addSchool, listSchools };
