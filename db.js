const {MongoClient} = require("mongodb")
const dotenv = require("dotenv")
dotenv.config()
const client = new MongoClient(
    process.env.CONNECTION_STRING
);
async function start() {
    try {
    await client.connect();
    module.exports = client.db("myDatabaseName");
    const app = require("./app");
    app.listen(process.env.PORT, () => {
      console.log("working on the 3000 port");
    });
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }
}
start()