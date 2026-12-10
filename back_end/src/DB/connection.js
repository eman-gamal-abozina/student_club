import mongoose from "mongoose";

export const connectDB = async () => {
    try{
        const URI=process.env.MONGOOSE_URI
       await mongoose.connect(URI)
       console.log('connected to DB successfully!');
    }catch(error){
        console.log('falied to connect with DB');


    }

}