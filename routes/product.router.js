import express from "express"
import { addProduct, getAllProducts, updateProduct, deleteProduct } from "../controllers/Product.controller.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.post("/addProduct", upload.single("image"), addProduct);
router.get("/getAllProducts", getAllProducts);
router.put("/updateProduct/:id", upload.single("image"), updateProduct);
router.delete("/deleteProduct/:id", deleteProduct);

export default router;


