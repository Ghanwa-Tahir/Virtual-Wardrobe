const express = require('express');
const router = express.Router();
const { addClothing, getClothing } = require('../controllers/wardrobeController');

router.post('/add', addClothing);
router.get('/', getClothing);

module.exports = router;
