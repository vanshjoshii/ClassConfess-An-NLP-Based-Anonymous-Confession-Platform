const express = require('express');
const { castVote } = require('../Controller/Vote.controller');
const router = express.Router();

router.post('/cast', castVote);

module.exports = router;
