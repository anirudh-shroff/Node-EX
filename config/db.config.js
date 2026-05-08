const mongoose = require('mongoose');

const mongoURI = process.env.MONGO_URL;

const db = async () => {
    try {
        await mongoose.connect(mongoURI);
        console.log("MongoDB connected");
    } catch (err) {
        console.log(err);
    }
}

module.exports = { db };