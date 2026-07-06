import expressAsyncHandler from "express-async-handler";
import { getSettings, saveSettings } from "../models/settings.model.js";

export const fetchSettings = expressAsyncHandler(async (req, res) => {
  const settings = await getSettings();

  if (!settings) {
    return res.status(404).json({ message: "Settings not found" });
  }

  res.json(settings);
});

export const updateSettings = expressAsyncHandler(async (req, res) => {
  const data = {
    ...req.body,
    logo_url: req.file
      ? `/uploads/${req.file.filename}`
      : req.body.existing_logo || "",
  };

  await saveSettings(data);

  res.status(200).json({
    success: true,
    message: "Settings updated successfully!",
  });
});