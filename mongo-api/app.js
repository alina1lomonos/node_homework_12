import express from "express";
import { connectDB } from "./db/index.js";
import dotenv from "dotenv";
import { ObjectId } from "mongodb";
dotenv.config();

const app = express();
app.use(express.json());

let db;
let productsCollection;

async function startServer() {
  db = await connectDB();
  productsCollection = db.collection("products");

  app.post("/products", async (req, res) => {
    try {
      const result = await productsCollection.insertOne(req.body);
      res.status(201).json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get("/products", async (req, res) => {
    try {
      const products = await productsCollection.find().toArray();
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get("/products/:id", async (req, res) => {
    try {
      const product = await productsCollection.findOne({
        _id: new ObjectId(req.params.id),
      });
      if (!product) return res.status(404).json({ message: "Not found" });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put("/products/:id", async (req, res) => {
    try {
      const result = await productsCollection.updateOne(
        { _id: new ObjectId(req.params.id) },
        { $set: req.body }
      );
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete("/products/:id", async (req, res) => {
    try {
      const result = await productsCollection.deleteOne({
        _id: new ObjectId(req.params.id),
      });
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  app.listen(process.env.PORT, () =>
    console.log(`API → http://localhost:${process.env.PORT}`)
  );
}

startServer();
