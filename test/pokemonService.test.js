const pokemonService = require("../src/pokemon/pokemon.service");
const httpClient = require("../src/utils/httpClient");

describe("Pokemon API", () => {
  it("should fetch Pokémon data", async () => {
    const data = await pokemonService.getPokemon(
      "https://pokeapi.co/api/v2/pokemon"
    );
    expect(data).toHaveProperty("results");
  });

  it("should fetch data from a URL", async () => {
    const data = await httpClient.httpGet("https://pokeapi.co/api/v2/pokemon");
    expect(data).toHaveProperty("results");
  });
});
