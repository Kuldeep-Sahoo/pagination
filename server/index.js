import express from "express";
import dbConnect from "./db/index.js";
import { addProduct,getProducts } from "./controller/product.controller.js";
import cors from "cors"
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors())
dbConnect();

app.get("/", (req, res) => {
  res.send("Working");
});

app.post("/api/products", addProduct);
app.get("/api/products",getProducts );

app.listen(port, () => {
  console.log("Serveris listening on 3000");
});
