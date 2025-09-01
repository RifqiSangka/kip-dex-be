const moveService = require("./moves.service");

exports.getMovePagination = async (req, res) => {
  try {
    const { page, limit } = req.query;
    const moves = await moveService.getMovePagination(page, limit);
    res.json(moves);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMovePokemon = async (req, res) => {
  try {
    const { id } = req.params;
    const pokemon = await moveService.getMovePokemon(id);
    res.json(pokemon);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
