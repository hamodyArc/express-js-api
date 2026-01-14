import { Router } from "express";
import { getUsers } from "../controllers/user.controller";
import { createUser } from "../controllers/user.controller";
const router = Router()

router.get("/", getUsers)
router.post("/", createUser)

export default router