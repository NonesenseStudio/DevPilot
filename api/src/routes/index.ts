import { Router } from "express";
import healthRouter from "./health.routes.js";
import userRouter from "./user.routes.js";
import systemRouter from "./system.routes.js";
import chatRouter from "./chat.routes.js";
import conversationRouter from "./conversation.routes.js";

const router: Router = Router();

router.use("/health", healthRouter);
router.use("/users", userRouter);
router.use("/system", systemRouter);
router.use("/chat", chatRouter);
router.use("/conversations", conversationRouter);

export default router;
