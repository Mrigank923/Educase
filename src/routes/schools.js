const express = require('express');
const router = express.Router();
const { addSchool, listSchools } = require('../controllers/schoolsController');
const { addSchoolValidation, listSchoolsValidation } = require('../validators/schoolsValidators');

router.post('/addSchool', addSchoolValidation, addSchool);
router.get('/listSchools', listSchoolsValidation, listSchools);

module.exports = router;
