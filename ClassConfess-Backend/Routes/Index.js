const express = require('express');
const router = express.Router();
const userRoutes = require('./User.routes');
const categoryRoutes = require('./Category.routes');  
const confessionRoutes = require('./Confession.routes');  
const likesRoutes = require('./Likes.route');
const commentRoutes = require('./Comment.routes');
const { verifyToken } = require('../Utility/token.utils');
router.use('/user',userRoutes);
router.use('/category',verifyToken, categoryRoutes);
router.use('/confession',verifyToken, confessionRoutes  );
router.use('/likes',verifyToken,likesRoutes );
router.use('/comment',verifyToken,commentRoutes );

     
module.exports = router;