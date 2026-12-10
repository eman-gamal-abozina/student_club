import { Router } from "express";
import { createMessage } from "./message.service.js";
export const router=Router()
router.post('/create',createMessage)
export default router