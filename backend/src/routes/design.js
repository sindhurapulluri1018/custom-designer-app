// backend/src/routes/design.js
const express = require('express');
const router = express.Router();

const { saveDesign, getDesigns } = require('../controllers/design');

// POST /api/design/save
router.post('/save', saveDesign);

// GET /api/designs
router.get('/', getDesigns);

module.exports = router;
