import { Router } from "express";
import {
  getUserController,
  getUsersController,
} from "../controllers/user.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { userIdSchema, userListQuerySchema } from "../schemas/user.schema.js";

const router: Router = Router();

router.get("/:id", validate(userIdSchema, "params"), getUserController);

router.get("/", validate(userListQuerySchema, "query"), getUsersController);
export default router;
