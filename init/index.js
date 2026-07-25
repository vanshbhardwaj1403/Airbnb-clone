const mongoose = require("mongoose");
const path = require("path");

// Load .env
require("dotenv").config({
    path: path.join(__dirname, "../.env"),
});

const initData = require("./data.js");
const Listing = require("../models/listing.js");

async function main() {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✅ DB Connected");
}

main()
    .then(() => initDB())
    .catch((err) => console.log(err));

async function initDB() {
    await Listing.deleteMany({});
    initData.data= initData.data.map((obj) =>({...obj, owner:"6a5e3340b27abd1a23befc32"}));
    await Listing.insertMany(initData.data);
    console.log("✅ Data initialized");
    mongoose.connection.close();
}