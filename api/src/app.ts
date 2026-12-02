import express, { type Express } from "express";
import cors from "cors";
import apiRouter from "./routes/index.js";
import { errorMiddleware } from "./middlewares/error.middleware.js";

const app: Express = express();

// 1. CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ?? "http://localhost:5173",
  }),
);

// 2. JSON 解析
app.use(express.json({ limit: "1mb" }));

// 3. API 路由
app.use("/api", apiRouter);

// 4. 404 处理
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: `Cannot ${req.method} ${req.originalUrl}`,
    },
  });
});

// 5. 全局异常处理，必须放在最后
app.use(errorMiddleware);

export default app;
