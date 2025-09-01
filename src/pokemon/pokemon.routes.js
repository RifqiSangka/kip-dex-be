const express = require("express");
const router = express.Router();
const pokemonController = require("./pokemon.controller");

router.get("/", pokemonController.getPokemonPagination);
router.get("/:id", pokemonController.getPokemonByName);

module.exports = router;
