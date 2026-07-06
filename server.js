import express from "express";
import cors from "cors";
import dotenv from "dotenv";
// import path from "path";
import "./config/db.js";
import userRoute from "./routes/user.router.js";
import heroRoute from "./routes/hero.router.js";
import aboutUsRoute from "./routes/aboutUs.router.js";
import settingsRoute from "./routes/settings.routes.js";
import productRoute from "./routes/Product.router.js";
import contactRoutes from "./routes/contact.routes.js"

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/admin", userRoute);
app.use("/api/hero", heroRoute);
app.use("/api/aboutUs", aboutUsRoute);
app.use('/api/settings', settingsRoute);
app.use('/api/product', productRoute);
app.use("/api/contact", contactRoutes)

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});