const express = require("express");
const cors = require("cors");

require("dotenv").config();

const pokemonRoutes = require("./pokemon/pokemon.routes");

const app = express();

app.use(
  cors({
    origin: "http://localhost:3030",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use("/api/pokemon", pokemonRoutes);
app.use("/api/moves", require("./moves/moves.routes"));

module.exports = app;
