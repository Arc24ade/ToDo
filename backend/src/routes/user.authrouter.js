import { Router } from "express";
import { regUser,login } from "../controllers/user.controller.js";

const router = Router()

router.post('/register',regUser)
router.post('/login',login)


export default router;