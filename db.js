import { config } from "dotenv";
import { MongoClient, Db, ObjectId } from "mongodb";
config();

const client = new MongoClient(process.env.DB_CONNECTION);

/**
 * @type {Db | null}
 */
let db = null;

/**
 * @returns {Promise<Db>}
 */
export async function connect() {
  try {
    await client.connect();
    db = client.db("start_mongo");
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error(err);
  }
}

export function getDB() {
  if (!db) {
    throw new Error("db not exist");
  } else {
    return db;
  }
}

// connect();
// מציאה לפי ID חייבים לעשות new ObjectId
// const result = await db.collection("users").findOne({_id: new ObjectId ('6953875d6e90c6d254cee9d3')})

// find רגיל צריך לעשות toArray() בסוף
// const result = await db.collection("users").find({_id: new ObjectId ('6953875d6e90c6d254cee9d3')}).toArray()

// console.log(result)

// export default db;
