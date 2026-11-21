import mongoose from "mongoose";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ObjectId = mongoose.Types.ObjectId;
const dataPath = path.join(__dirname, "../data");

async function seedDatabase() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/aroundb");

    const db = mongoose.connection.db;

    const users = JSON.parse(
      fs.readFileSync(path.join(dataPath, "users.json"), "utf8"),
    );

    const cards = JSON.parse(
      fs.readFileSync(path.join(dataPath, "cards.json"), "utf8"),
    );

    const userIds = new Set(users.map((user) => user._id));

    // Validate all card references before importing.
    for (const card of cards) {
      if (!userIds.has(card.owner._id)) {
        throw new Error(`Unknown card owner: ${card.owner._id}`);
      }

      for (const like of card.likes) {
        if (!userIds.has(like._id)) {
          throw new Error(`Unknown user in likes: ${like._id}`);
        }
      }
    }

    // Insert or update seed users without deleting existing users.
    const userOperations = users.map((user) => {
      const { _id, ...userData } = user;

      return {
        replaceOne: {
          filter: { _id: new ObjectId(_id) },
          replacement: {
            _id: new ObjectId(_id),
            ...userData,
          },
          upsert: true,
        },
      };
    });

    // Convert embedded owner and likes objects into ObjectId references.
    const cardOperations = cards.map((card) => ({
      replaceOne: {
        filter: { _id: new ObjectId(card._id) },
        replacement: {
          _id: new ObjectId(card._id),
          name: card.name,
          link: card.link,
          owner: new ObjectId(card.owner._id),
          likes: card.likes.map((like) => new ObjectId(like._id)),
          createdAt: new Date(card.createdAt),
        },
        upsert: true,
      },
    }));

    await db.collection("users").bulkWrite(userOperations);
    await db.collection("cards").bulkWrite(cardOperations);

    console.log("\nSeed import completed successfully.");
    console.log("Seed users:", users.length);
    console.log("Seed cards:", cards.length);
    console.log("Total users:", await db.collection("users").countDocuments());
    console.log("Total cards:", await db.collection("cards").countDocuments());
  } catch (error) {
    console.error("Seed import failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
