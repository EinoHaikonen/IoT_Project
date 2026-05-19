import { MongoClient, ServerApiVersion } from "mongodb";

// TODO: COPY YOUR DATABASE CONNECTION STRING BELOW
const uri = "";
// REMEMBER TO USE: ""
// USE: mongodb://
// DON'T USE: mongodb+srv://
// REMEMBER: username:password

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export async function run() {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });
    console.log("OK -- CONNECTED TO MONGODB");
  } catch (error) {
    console.log(error);
  }
}

const db = client.db("IoT_Platform");

export { db };
