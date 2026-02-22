const express = require('express');
const { addComment, getComments } = require('../Controller/Comment.controller');
const router = express.Router();

router.post('/create', addComment); // also used for replies when parentCommentId provided
router.get('/:confessionId', getComments);

module.exports = router;