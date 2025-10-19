import mongoose from 'mongoose';

const mongoose_connection=async ()=>{
    try{
        let conn = await mongoose.connect('mongodb://127.0.0.1:27017/InterIITtech');
        console.log("Connected to MongoDB");
        
    }
    catch(err){
        console.log("Error in connecting to MongoDB",err);
    }

}
export default mongoose_connection;