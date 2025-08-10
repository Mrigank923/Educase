const pool = require('../db/pool');

// Add a school
async function createSchool({ name, address, latitude, longitude }) {
  const sql = `
    INSERT INTO schools (name, address, latitude, longitude)
    VALUES (?, ?, ?, ?)
  `;
  const [result] = await pool.execute(sql, [name, address, latitude, longitude]);
  return result.insertId;
}

// List schools sorted by distance
async function findSchoolsSortedByDistance(lat, lng) {
  const sql = `
    SELECT
      id, name, address, latitude, longitude,
      (6371 * ACOS(
        COS(RADIANS(?)) * COS(RADIANS(latitude)) *
        COS(RADIANS(longitude) - RADIANS(?)) +
        SIN(RADIANS(?)) * SIN(RADIANS(latitude))
      )) AS distance_km
    FROM schools
    ORDER BY distance_km ASC
    LIMIT 100;
  `;
  const [rows] = await pool.execute(sql, [lat, lng, lat]);
  return rows;
}

module.exports = { createSchool, findSchoolsSortedByDistance };
