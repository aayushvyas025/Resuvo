import express from "express";
import "dotenv/config";
import cors from "cors";
import configDatabase from "#config/db/db.config";
import mainRoutes from "#routes/main.route";

const app = express();
const port = process.env.BACKEND_PORT || 3000; 

console.log(process.env.NODE_ENV === "development");
console.log(process.env.CLIENT_BASE_URL)

app.use(express.json({ limit: "10MB" }));
if (process.env.NODE_ENV === "development") {
  console.log('CORS Working')
  app.use(
    cors({
      origin: process.env.CLIENT_BASE_URL,
      credentials: true,
    }),
  );
}

app.use("/resuvo/api", mainRoutes);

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
