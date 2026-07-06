import express from "express";
import { login } from "../controllers/user.controller.js";

const userRoute = express.Router();

userRoute.post("/login", login);

export default userRoute;