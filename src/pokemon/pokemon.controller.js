const pokemonService = require("./pokemon.service");

exports.getPokemonPagination = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const pokemon = await pokemonService.getPokemonPage(page, limit);
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPokemonByName = async (req, res) => {
  try {
    const { id } = req.params;
    const pokemon = await pokemonService.getPokemonByNameId(id);
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message, status: 500 });
  }
};
