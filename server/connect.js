const { MongoClient, ServerApiVersion } = require('mongodb');
const dns = require("dns")
require("dotenv").config({path: "./.env"})

const mongoURI = process.env.URI
if((mongoURI).startsWith("mongodb+srv://")){
  dns.setServers(["8.8.8.8", "8.8.4.4"])
}

const client = new MongoClient(process.env.URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let database

module.exports = {
  connectToServer: () => {
    database = client.db("pobla")
  },

  getDB: () => {
    return database 
  }
}

