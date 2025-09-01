const express = require("express");
const router = express.Router();
const moveController = require("./moves.controller");

router.get("/:id", moveController.getMovePokemon);

module.exports = router;
