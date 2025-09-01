const { httpGet } = require("../utils/httpClient");

exports.getMovePagination = async (page, limit) => {
  const url = `https://pokeapi.co/api/v2/move?offset=${
    (page - 1) * limit
  }&limit=${limit}`;

  return await httpGet(url);
};

exports.getMoveByNameId = async (args) => {
  const url = `https://pokeapi.co/api/v2/move/${args}`;
  return await httpGet(url);
};

const fetchBatches = async (items, batchSize) => {
  const result = [];

  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);

    const batchResults = await Promise.all(
      batch.map(async ({ name, url }) => {
        try {
          const data = await httpGet(url);
          if (!data?.species?.url) {
            throw new Error("No species URL found");
          }
          const species = await httpGet(data.species.url);
          const enName = species.names.find(
            (name) => name.language.name === "en"
          );
          return {
            name,
            pokemonAttributes: {
              species: enName ? enName.name : species.names[0].name,
              sprite: data.sprites.front_default,
            },
          };
        } catch (error) {
          return { name, error: error.message };
        }
      })
    );
    result.push(...batchResults);
  }

  return result;
};

exports.getMovePokemon = async (args) => {
  const url = `https://pokeapi.co/api/v2/move/${args}`;
  console.log("URL:", url);
  const res = await httpGet(url);
  const pokemonData = await fetchBatches(res.learned_by_pokemon, 5);
  const data = {
    id: res.id,
    name: res.name,
    moveName: res.names[7].name,
    power: res.power,
    accuracy: res.accuracy,
    pp: res.pp,
    damageClass: res.damage_class.name,
    type: res.type.name,
    effectEntries: res.effect_entries[0].effect,
    effectChance: res.effect_chance,
    pokemonData,
  };
  return data;
};
