import express from "express";
import "dotenv/config";
import cors from "cors";
import path from "path";
import configDatabase from "#config/db/db.config";
import mainRoutes from "#routes/main.route";

const app = express();
const port = process.env.BACKEND_PORT || 3000;
const __dirname = path.resolve();

app.use(express.json({ limit: "10MB" }));
if (process.env.NODE_ENV === "development") {
  app.use(
    cors({
      origin: process.env.CLIENT_BASE_URL,
      credentials: true,
    }),
  );
}

app.use("/resuvo/api", mainRoutes);

if (process.env.NODE_ENV === "development") {
  app.use(express.static(path.join(__dirname, "../client/dist")));
  app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/dist/index.html"));
  });
}

app.use((error, req, res, next) => {
  console.error(error.message);
  res.status(500).json({ success: false, message: "Internal server error" });
});

async function startServer() {
  try {
    await configDatabase();
    app.listen(port, () => {
      console.log(`Server-up and running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error(`Error, while start Server: ${error.message}`);
  }
}

startServer();
