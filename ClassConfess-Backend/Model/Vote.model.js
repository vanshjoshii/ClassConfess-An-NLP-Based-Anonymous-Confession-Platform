const mongoose = require('mongoose');

// value: 1 (upvote), -1 (downvote)
const voteSchema = new mongoose.Schema({
  confessionId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Confessions',
    required: true,
    index: true
  },
  commentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Comments',
    required: false,
    index: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Users',
    required: true,
    index: true
  },
  value: {
    type: Number,
    enum: [1, -1],
    required: true
  }
}, { timestamps: true });

voteSchema.index({ confessionId: 1, userId: 1 }, { unique: true, partialFilterExpression: { confessionId: { $exists: true } } });
voteSchema.index({ commentId: 1, userId: 1 }, { unique: true, partialFilterExpression: { commentId: { $exists: true } } });

module.exports = mongoose.model('Votes', voteSchema);
