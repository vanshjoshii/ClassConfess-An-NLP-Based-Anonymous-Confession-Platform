const express = require('express');
const router = express.Router();
const { createConfession, getAllConfessions, deleteConfession } = require('../Controller/Confession.controller');
const { verifyToken } = require('../Utility/token.utils');

router.post('/create', verifyToken, createConfession);
router.get('/all', getAllConfessions);
router.delete('/:id', verifyToken, deleteConfession);

module.exports = router;