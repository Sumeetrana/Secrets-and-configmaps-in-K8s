require("dotenv").config({
  file: "./secret/.env", // We are storing .env file in this path, as defined in the deployment.yml file
});

import express from "express";

const app = express();

console.log(process.env.DATABASE_URL);
console.log(process.env.PORT);

app.get("/", (req, res) => {
  res.json({
    db: process.env.DATABASE_URL,
    port: process.env.PORT,
  });
});

app.listen(process.env.PORT);
