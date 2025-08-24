import mongoose from "mongoose";
const dbConnect = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/productpagination");
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("MongoDB ERROR-->>", error);
  }
};

export default dbConnect
