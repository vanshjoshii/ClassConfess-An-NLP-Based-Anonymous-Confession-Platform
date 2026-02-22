const express = require('express');
const router = express.Router();
const { createUser, getAllUsers, deleteUser, updateUser, loginUser, getUserById } = require('../Controller/User.controller');
const { verifyToken } = require('../Utility/token.utils');

router.post('/create', createUser);
router.get('/all',verifyToken,getAllUsers)
router.get('/user',verifyToken,getUserById)
router.delete('/:id',verifyToken, deleteUser);
router.put('/:id',verifyToken, updateUser);
router.post('/login', loginUser);



module.exports = router;