import app from "./app.js";

const PORT = Number(process.env.PORT ?? 3000);

const server = app.listen(PORT, () => {
  console.log(`DevPilot Backend is running at http://localhost:${PORT}`);
});

server.on("error", (error) => {
  console.error("HTTP Server Error:", error);
  process.exitCode = 1;
});
