const confession = require("../Model/Confession.model");
const Vote = require("../Model/Vote.model");
const { getConfessionPipeline } = require("../Service/confession.service");
const mongoose = require('mongoose');

// body: { confessionId?, commentId?, value } where value in {1,-1}
const castVote = async (req, res) => {
  try {
    const { confessionId, commentId, value } = req.body;
    if ((!confessionId && !commentId) || ![1,-1].includes(value)) {
      return res.status(400).json({ message: "Invalid vote payload", status: 400 });
    }
    const userId = req?.body?.userId || req?.user?.id;

    const query = { userId };
    if (confessionId) query.confessionId = confessionId; else query.commentId = commentId;

    const existing = await Vote.findOne(query);

    if (existing) {
      if (existing.value === value) {
        // same vote -> remove (toggle off)
        await Vote.deleteOne({ _id: existing._id });
      } else {
        existing.value = value;
        await existing.save();
      }
    } else {
      const vote = new Vote({ ...query, value });
      await vote.save();
    }

    if (confessionId) {
      const matchStage = { _id: new mongoose.Types.ObjectId(confessionId) };
      const pipeline = getConfessionPipeline(matchStage);
      const data = await confession.aggregate(pipeline);
      return res.status(200).json({ message: "Vote processed", confession: data[0] });
    }

    return res.status(200).json({ message: "Vote processed" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

module.exports = { castVote };
