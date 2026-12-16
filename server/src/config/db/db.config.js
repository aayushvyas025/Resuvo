import dns from "node:dns";
import mongoose from "mongoose";

async function configDatabase() {
  try {
     dns.setServers(["8.8.8.8", "1.1.1.1"]);
    mongoose.connection.on("connected", () =>
      console.log(`Database Connected Successfully`),
    );

    let mongoDBUri = process.env.MONGODB_URI;
    const projectName = "resuvo";
    if (!mongoDBUri) {
      throw new Error("MONGODB_URI environment variable not setup");
    }

    if (mongoDBUri.endsWith("/")) {
      mongoDBUri = mongoDBUri.slice(0, -1);
    }
    const db = await mongoose.connect(`${mongoDBUri}/${projectName}`);
    console.log(`Database Host: ${db.connection.host}`);
  } catch (error) {
    console.error(`Error, while config database: ${error.message}`);
    process.exit(1);
  }
}

export default configDatabase;
