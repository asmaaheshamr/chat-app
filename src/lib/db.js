
import mongoose from "mongoose";
import { config } from "dotenv";
config();

export const connectDb = async () => {
    try {
        const connection = await mongoose.connect(process.env.CONN_STRING);
        console.log(`connect to db: ${connection.connection.host}`);
    } catch (err) {
        console.error("error connect to db:", err.message);
        process.exit(1); // Exit with failure
    }
};