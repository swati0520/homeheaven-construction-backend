import asyncHandler from "express-async-handler";
// import { getHeroContent, saveHeroContent } from "../models/heroModel.js";
import {getHeroContent, saveHeroContent} from "../models/hero.model.js"

export const fetchHeroContent = asyncHandler(async (req, res) => {
  const hero = await getHeroContent();

  if (!hero) {
    return res.status(404).json({ message: "Hero content not found" });
  }

  res.json(hero);
});

export const updateHeroContent = asyncHandler(async (req, res) => {
  const data = {
    ...req.body,
    background_image: req.file
      ? `/uploads/${req.file.filename}`
      : req.body.existing_bg_image || "",
  };


  await saveHeroContent(data);

  res.status(200).json({
    success: true,
    message: "Hero content saved successfully!",
  });
});