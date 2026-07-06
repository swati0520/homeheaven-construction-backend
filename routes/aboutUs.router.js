import express from "express";
import { upload } from "../middleware/upload.js";
import { fetchAboutUsContent, updateAboutUs } from "../controllers/aboutUs.controller.js";

const router = express.Router();

router.get("/getAboutUs", fetchAboutUsContent);
router.put("/updateAboutUs",upload.any(),updateAboutUs);

export default router;
