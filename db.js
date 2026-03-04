import mongoose from "mongoose";

export const connectDB = async ()=> {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MONGO DB connected ");
    }
    catch(err){
        console.log("MONGO DB connection failed");
        process.exit(1);
    }
}