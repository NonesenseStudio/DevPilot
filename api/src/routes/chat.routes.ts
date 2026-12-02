import { Router } from "express";
import { chatController } from "../controllers/chat.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { chatRequestSchema } from "../schemas/chat.schema.js";

const router: Router = Router();

router.post("/", validate(chatRequestSchema, "body"), chatController);

export default router;
