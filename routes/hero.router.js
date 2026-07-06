import express from "express";
import { upload } from "../middleware/upload.js";
import { fetchHeroContent, updateHeroContent } from "../controllers/hero.controller.js";
// import {fetchHeroContent,updateHeroContent,} from "../controllers/heroController.js";

const router = express.Router();

router.get("/getHero", fetchHeroContent);
router.put("/updateHero",upload.single("background_image"),updateHeroContent);

export default router;