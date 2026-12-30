import { Db, MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const defaultDb = process.env.MONGODB_DB || "techwithjoshi";

const options = {
  maxPoolSize: 10,
  minPoolSize: 1,
  maxIdleTimeMS: 60000,
  serverSelectionTimeoutMS: 4500,
  socketTimeoutMS: 20000,
};

declare global {
  // eslint-disable-next-line no-var
  var _twjMongoClientPromise: Promise<MongoClient | null> | undefined;
}

function getClientPromise(): Promise<MongoClient | null> {
  if (!uri) return Promise.resolve(null);
  if (!global._twjMongoClientPromise) {
    const client = new MongoClient(uri, options);
    global._twjMongoClientPromise = client.connect().catch((err) => {
      console.warn("MongoDB connection unavailable, using fallback storage:", err?.message || err);
      global._twjMongoClientPromise = undefined;
      return null;
    });
  }
  return global._twjMongoClientPromise;
}

export async function getDatabase(dbName = defaultDb): Promise<Db | null> {
  const client = await getClientPromise();
  if (!client) return null;
  return client.db(dbName);
}
