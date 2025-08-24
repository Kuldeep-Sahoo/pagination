import mongoose from "mongoose";
const ProductSchema = new mongoose.Schema(
  {
    productId: mongoose.Schema.Types.ObjectId,
    prodName: String,
    prodDesc: String,
  },
  { timestamps: true }
);

const user = mongoose.model("Product", ProductSchema);
export default user;
