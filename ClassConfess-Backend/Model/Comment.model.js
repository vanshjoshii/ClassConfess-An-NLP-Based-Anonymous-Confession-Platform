const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema({
    confessionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Confessions',
        required: true
    },  
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        required: true
    },
    parentCommentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Comments',
        required: false,
        index: true
    },
    comment: {
        type: String,
        required: true,
        trim: true
    }
   
}, {
    timestamps: true,
});

const Comments = mongoose.model('Comments', commentSchema);

module.exports = Comments;
