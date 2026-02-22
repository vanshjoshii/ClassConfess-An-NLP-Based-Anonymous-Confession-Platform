const mongoose = require('mongoose');


const dbConnection = async () => {
    
    try {
        let connection=await  mongoose.connect('mongodb+srv://lalitmendapara95:EIT36uZciwtiG5ed@classconfess.0uciirn.mongodb.net/ClassConfess?retryWrites=true&w=majority&appName=ClassConfess', {
          
        });
        console.log('Database connected successfully');
        // return dbConnection;
        
    } catch (err) {
        console.log('Error connecting to the database:', err);
    }
}
module.exports = dbConnection;