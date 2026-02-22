const express = require('express');
const { createCategory, getAllCategories, deleteCategory, updateCategory } = require('../Controller/Category.controller');
const router = express.Router();

router.post('/create', createCategory);
router.get('/all', getAllCategories)
router.delete('/:id', deleteCategory);
router.put('/:id', updateCategory);

module.exports = router;