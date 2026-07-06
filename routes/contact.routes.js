import express from "express";
import {
  createInquiry,
  fetchAllInquiries,
  fetchInquiryById,
  removeInquiry,
} from "../controllers/contact.controller.js";
const router = express.Router();

router.post("/addInquiry", createInquiry);
router.get("/getAllInquiries", fetchAllInquiries);
router.delete("/deleteInquiry/:id", removeInquiry);

export default router;