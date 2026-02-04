const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoServer;

const connectDB = async () => {
    try {
        // Try connecting to the provided URI first
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        if (error.message.includes('ECONNREFUSED')) {
            console.warn('Local MongoDB connection refused. Starting In-Memory MongoDB Server for demo...');

            try {
                mongoServer = await MongoMemoryServer.create();
                const mongoUri = mongoServer.getUri();

                await mongoose.connect(mongoUri);
                console.log(`In-Memory MongoDB Started and Connected: ${mongoUri}`);
                console.log('NOTE: Data will be lost when the server restarts.');
            } catch (innerError) {
                console.error('Failed to start In-Memory MongoDB:', innerError.message);
                process.exit(1);
            }
        } else {
            console.error(`Database Error: ${error.message}`);
            process.exit(1);
        }
    }
};

module.exports = connectDB;
