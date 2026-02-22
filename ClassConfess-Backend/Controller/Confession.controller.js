const confession = require("../Model/Confession.model");
const ConfessionModel = require("../Model/Confession.model");
const mongoose = require('mongoose');
const axios = require('axios'); // Import axios

const createConfession = async (req, res) => {
    try {
        const { confession, category, userId } = req.body;
        if (!confession) {
            return res.status(400).json({ message: "Confession is required", status: 400 });
        }

        // --- Call Moderation API ---
        try {
            const moderationResponse = await axios.post('http://127.0.0.1:5000/moderate', {
                text: confession
            });

            const moderationResult = moderationResponse.data;

            // Block content if it's toxic or has blacklisted keywords
            if (moderationResult.is_toxic) {
                return res.status(400).json({
                    message: "This confession violates our community guidelines and cannot be posted.",
                    reason: "Content flagged as inappropriate.",
                    status: 400
                });
            }
        } catch (apiError) {
            console.error("Moderation service error:", apiError.message);
            // Decide if you want to block posts if the moderation service is down
            // For now, we'll log the error and proceed
        }
        // --- End Moderation Check ---

        let payload={
            confession,
            CategoryId:category,
            userId:userId || req?.user?.id
        }
        const newConfession = new ConfessionModel(payload);
        console.log("newConfession :", newConfession);
        await newConfession.save();
        res.status(201).json({ message: "Confession created successfully", confession: newConfession });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error.message });
    }
}
const getAllConfessions = async (req, res) => {
    try {
        const matchStage = {};
        let cursorId = req.query?.cursorId || null;
        let search=req.query?.search || null;
        if (req.query.categoryId) {
            matchStage.CategoryId = new mongoose.Types.ObjectId(req.query.categoryId);
        }

        if (req.query.userId) {
            matchStage.userId = new mongoose.Types.ObjectId(req.query.userId);
        }
        if (cursorId) {
            matchStage._id = { $lt: new mongoose.Types.ObjectId(cursorId) };
        }
        if (search) {
            matchStage.confession = { $regex: search, $options: 'i' }; // case-insensitive
        }

        // const confessions = await ConfessionModel.find().select('-categoryId').populate('userId', 'name').lean();
        let pipeline = [
            { $match: matchStage },
            {
                $lookup: {
                    from: 'users', // the collection name in MongoDB
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'userData'
                }
            },
            {
                $unwind: '$userData'
            },
            {
                $lookup: {
                    from: 'categories',
                    localField: 'CategoryId',
                    foreignField: '_id',
                    as: 'categoryData'
                }
            },
            { $unwind: { path: '$categoryData', preserveNullAndEmptyArrays: true } },
            {
                $lookup: {
                    from: 'votes',
                    localField: '_id',
                    foreignField: 'confessionId',
                    as: 'votes'
                }
            },
            { $addFields: {
                upvotes: { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.value', 1] } } } },
                downvotes: { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.value', -1] } } } },
                score: { $subtract: [
                    { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.value', 1] } } } },
                    { $size: { $filter: { input: '$votes', as: 'v', cond: { $eq: ['$$v.value', -1] } } } }
                ] }
            } },
            {
                $lookup: {
                    from: 'comments',
                    localField: '_id',
                    foreignField: 'confessionId',
                    as: 'comments'
                }
            },
            {
                $addFields: {
                    commentCount: { $size: '$comments' }
                }
            },
            {
                $project: {
                    confession: 1,
                    createdAt: 1,
                    userData: {
                        _id: 1,
                        name: 1,
                        email: 1
                    },
                    categoryData: {
                        _id: 1,
                        name: 1 // change as per your schema
                    },
                    upvotes:1,
                    downvotes:1,
                    score:1,
                    commentCount: 1,

                    likes: 1,
                    comments: 1
                }
            },
            // sorting injected below
        ]
        const sortType = req.query.sort || 'new';
        if (sortType === 'top') {
            pipeline.push({ $sort: { score: -1, createdAt: -1 } });
        } else if (sortType === 'hot') {
            pipeline.push({ $addFields: { hotScore: { $add: [ { $cond: [ { $gt: ['$score', 0] }, 1, { $cond: [ { $lt: ['$score', 0] }, -1, 0 ] } ] }, { $divide: [ { $log10: { $add: [ { $abs: '$score' }, 1 ] } }, 10 ] }, { $divide: [ { $subtract: [ new Date(), '$createdAt' ] }, 1000*60*60*24 ] } ] } } });
            pipeline.push({ $sort: { hotScore: -1 } });
        } else {
            pipeline.push({ $sort: { createdAt: -1 } });
        }
        if (req?.query?.limit) {
            pipeline.push({ $limit: parseInt(req.query.limit) });

        }
        const confessions = await ConfessionModel.aggregate(pipeline);

        res.status(200).json({ message: "Confessions fetched successfully", confessions });
    } catch (error) {
        res.status(500).json({ message: "Error fetching confessions", error: error?.message });
    }
}
const deleteConfession = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user.id; // Assuming this is available from auth middleware

        const confession = await ConfessionModel.findById(id);

        if (!confession) {
            return res.status(404).json({ message: "Confession not found.", status: 404 });
        }

        // Authorization check
        if (confession.userId.toString() !== userId) {
            return res.status(403).json({ message: "You are not authorized to delete this confession.", status: 403 });
        }

        await ConfessionModel.findByIdAndDelete(id);

        res.status(200).json({ message: "Confession deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error?.message });
    }
}

module.exports = {
    createConfession,
    getAllConfessions,
    deleteConfession
};