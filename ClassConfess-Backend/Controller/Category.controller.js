const Category = require("../Model/ConfessionCategory.model");
const createCategory = async (req, res) => {
    try {
        let { name, description } = req.body;
        if (!name) {
            return res.status(400).json({ message: "Name is required", status: 400 });
        }
        name=name[0].toUpperCase() + name.slice(1).toLowerCase(); 
        const existingCategory = await Category.findOne({ name });
        if (existingCategory) {
            return res.status(400).json({ message: "Category already exists", status: 400 });
        }
        const newCategory = new Category({ name, description });
        await newCategory.save();
        res.status(201).json({ message: "Category created successfully", category: newCategory });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error.message });
    }
}
const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();
        res.status(200).json({ message: "Categories fetched successfully", categories });
    } catch (error) {
        res.status(500).json({ message: "Error fetching categories", error: error?.message });
    }
}
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedCategory = await Category.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedCategory) { 
            return res.status(404).json({ message: "Category not found." });
        }
        res.status(200).json({ message: "Category updated successfully.", category: updatedCategory });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error?.message });
    }   
}
const deleteCategory = async (req, res) => {    
    try {
        const { id } = req.params;
        const deletedCategory = await Category.findByIdAndDelete(id);
        if (!deletedCategory) {
            return res.status(404).json({ message: "Category not found.",status: 404 });
        }
        res.status(200).json({ message: "Category deleted successfully.", category: deletedCategory });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error?.message });
    }
}
module.exports = {
    createCategory,
    getAllCategories,
    updateCategory,
    deleteCategory
};