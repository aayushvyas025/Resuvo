import express from "express";
import "dotenv/config";
import cors from "cors";
import configDatabase from "#config/db/db.config";

const app = express();
const port = process.env.BACKEND_PORT || 3000;

app.use(express.json({ limit: "10MB" }));
if (process.env.NODE_ENV === "development") {
  app.use(
    cors({
      origin: process.env.CLIENT_BASE_URL,
      credentials: true,
    }),
  );
}

app.use((error, request, response, next) => {
  console.error(error.message);
  response
    .status(500)
    .json({ success: false, message: "Internal server error" });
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
