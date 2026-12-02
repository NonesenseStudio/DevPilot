import { Router } from "express";
import healthRouter from "./health.routes.js";
import userRouter from "./user.routes.js";
import systemRouter from "./system.routes.js";

const router: Router = Router();

router.use("/health", healthRouter);
router.use("/users", userRouter);
router.use("/system", systemRouter);

export default router;
