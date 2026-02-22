const Comments = require("../Model/Comment.model");
const confession = require("../Model/Confession.model");
const { getConfessionPipeline } = require("../Service/confession.service");
const mongoose = require('mongoose');

const addComment = async (req, res) => {
    try {
        const { confessionId, comment, parentCommentId } = req.body;
        if (!confessionId || !comment) {
            return res.status(400).json({ message: "Confession ID and comment are required", status: 400 });
        }
        const userId = req?.body?.userId || req?.user?.id;
        const newComment = new Comments({ confessionId, userId, comment, parentCommentId });
        await newComment.save();

        const threaded = await buildThread(confessionId);
        return res.status(201).json({ message: "Comment added successfully", comment: newComment, comments: threaded });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error.message });
    }
};

const getComments = async (req, res) => {
    try {
        const { confessionId } = req.params;
        if (!confessionId) return res.status(400).json({ message: 'Confession ID required' });
        const threaded = await buildThread(confessionId);
        res.status(200).json({ comments: threaded });
    } catch (error) {
        res.status(500).json({ message: 'Internal Server Error', error: error.message });
    }
};

async function buildThread(confessionId){
    const flat = await Comments.find({ confessionId }).sort({ createdAt: 1 }).lean();
    const map = {};
    flat.forEach(c => { c.children = []; map[c._id.toString()] = c; });
    const roots = [];
    flat.forEach(c => {
        if (c.parentCommentId) {
            const parent = map[c.parentCommentId.toString()];
            if (parent) parent.children.push(c);
        } else {
            roots.push(c);
        }
    });
    return roots;
}

const deleteComment = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await Comments.findById(id);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found." });
        }

        // If admin, they can delete. If not, check ownership.
        if (req.user.role !== 'admin' && comment.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: "You are not authorized to delete this comment." });
        }

        await Comments.findByIdAndDelete(id);
        // Also delete replies to this comment
        await Comments.deleteMany({ parentCommentId: id });

        res.status(200).json({ message: "Comment and its replies deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error.", error: error.message });
    }
};

module.exports = { addComment, getComments, deleteComment };