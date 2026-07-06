import asyncHandler from "express-async-handler";
import { getAboutUsContent, updateAboutUsContent } from "../models/aboutUs.model.js";


export const fetchAboutUsContent = asyncHandler(async (req, res) => {
    const aboutUs = await getAboutUsContent();
    if (!aboutUs) {
        return res.status(404).json({ message: "About Us content not found" });
    }
    res.json(aboutUs);
}
);



export const updateAboutUs = asyncHandler(async (req, res) => {
    const data = { ...req.body };

    req.files?.forEach((file) => {
        data[file.fieldname] = `/uploads/${file.filename}`;
    });

    await updateAboutUsContent(data);

    res.status(200).json({
        success: true,
        message: "About Us content updated successfully!"
    });
});