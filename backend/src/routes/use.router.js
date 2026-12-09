import { Router } from "express";
import { userDashboard } from "../controllers/user.controller.js";

const router = Router();

router.get('/dashboard',userDashboard)

export default router;