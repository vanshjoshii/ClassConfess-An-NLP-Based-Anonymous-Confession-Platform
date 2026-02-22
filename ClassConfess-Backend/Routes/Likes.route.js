const express = require('express');
const { addRemoveLike } = require('../Controller/Likes.controller');
const router = express.Router();

router.post('/create', addRemoveLike);

module.exports = router;