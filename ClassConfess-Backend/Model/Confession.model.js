const mongoose = require('mongoose');

const confessionSchema = new mongoose.Schema({
    confession: {
        type: String,
        required: true,
        trim: true
    },
    CategoryId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Categories',
        required: false,
        nullable: true,
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Users',
        required: true, 
    },
   
}, {
    timestamps: true,
});

const confession = mongoose.model('Confessions', confessionSchema);

module.exports = confession;
