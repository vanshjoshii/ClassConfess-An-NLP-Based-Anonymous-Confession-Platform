const confession = require("../Model/Confession.model");
const Likes = require("../Model/Likes.model");
const { getConfessionPipeline } = require("../Service/confession.service");
const mongoose = require('mongoose');

const addRemoveLike = async (req, res) => {
    try {
        const { confessionId, } = req.body;
        if (!confessionId) {
            return res.status(400).json({ message: "Confession ID is required", status: 400 });
        }
        let matchStage = {};
        console.log("req.body", req.body, req.user);
        const userId = req?.body?.userId || req?.user?.id; // Assuming user ID is available in req.user
        console.log("userId", userId);
        const existingLike = await Likes.findOne({ confessionId, userId });
        matchStage._id = new mongoose.Types.ObjectId(confessionId)
        let pipeline = getConfessionPipeline(matchStage);
        if (existingLike) {
            // If like exists, remove it
            await Likes.deleteOne({ confessionId, userId });
            let confessionData = await confession.aggregate(pipeline);
            console.log("confession", confessionData);
            return res.status(200).json({ message: "Like removed successfully", confessions: confessionData[0] });
        }
        const newLike = new Likes({ confessionId, userId });
        await newLike.save();
        let confessionData = await confession.aggregate(pipeline);
        res.status(201).json({ message: "Like added successfully", like: newLike, confessions: confessionData[0] });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal Server Error.", error: error.message });
    }
}
module.exports = {
    addRemoveLike
}