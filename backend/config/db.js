import mongoose from 'mongoose';
const connectDB = async ()=>{
    try{
        await mongoose.connect(`${process.env.MONGODB_URI}/lancer`)
        console.log("Database is connected Successfully");
    }catch(error){
        console.log("Database is not connected:", error);
        process.exit(1);
    } 
}
export default connectDB;