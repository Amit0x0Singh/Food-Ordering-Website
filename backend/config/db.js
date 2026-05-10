import mongoose from "mongoose";

 const connectDB = async () => {
    try {
        await mongoose.connect('mongodb+srv://itsmeamitsingh200:amitsingh2005r@cluster0.jy4u1gl.mongodb.net/foodDel').then(() => console.log('DB Connected'));
    }
    catch (error) {
        console.error(`Coonection Failed! ${error}`)
    }
}

export default connectDB;