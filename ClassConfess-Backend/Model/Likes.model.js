const mongoose = require('mongoose');

const likeSchema = new mongoose.Schema({
    confessionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Confessions',
        required: true
    },  
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        required: true
    }
   
}, {
    timestamps: true,
});

const Likes = mongoose.model('Likes', likeSchema);

module.exports = Likes;
