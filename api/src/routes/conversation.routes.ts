import { Router } from "express";
import {
  getConversationsController,
  getConversationController,
  deleteConversationController,
} from "../controllers/conversation.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { conversationIdSchema } from "../schemas/conversation.schema.js";

const router: Router = Router();

router.get("/", getConversationsController);

router.get(
  "/:conversationId",
  validate(conversationIdSchema, "params"),
  getConversationController,
);

router.delete(
  "/:conversationId",
  validate(conversationIdSchema, "params"),
  deleteConversationController,
);

export default router;
