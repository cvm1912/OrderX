import mongoose from "mongoose";

const connectDB = async(req,res) => {
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("Database Connected Successfuly");
    }catch(err)
    {
        return res.status(500).json({
            success:false,
            message:"Internal Server Error"
        })
    }
}

export default connectDB;