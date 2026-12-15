import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoutes.js";
import productRouter from "./routes/productRoutes.js";

// App Config
dotenv.config();
const app = express();
const port = process.env.PORT || 4000;

// Middleware
const allowedOrigins = ["http://localhost:5173", "http://localhost:5174"];
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({ origin: allowedOrigins }));

// Routes
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);

app.get("/", (req, res) => {
  res.send("API is working");
});

app.listen(port, async (req, res) => {
  await connectDB();
  await connectCloudinary();
  console.log(`Server is running is at http://localhost:${port}`);
});
