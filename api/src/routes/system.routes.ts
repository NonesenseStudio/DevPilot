import { Router } from "express";
import { getSystemInfoController } from "../controllers/system.controller.js";

const router: Router = Router();

router.get("/info", getSystemInfoController);

export default router;
