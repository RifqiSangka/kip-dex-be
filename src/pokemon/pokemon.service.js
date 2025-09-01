const httpGet = require("../utils/httpClient").httpGet;

exports.getPokemonPage = async (page, limit) => {
  const url = `https://pokeapi.co/api/v2/pokemon?offset=${
    (page - 1) * limit
  }&limit=${limit}`;
  return await httpGet(url);
};

const fetchBatches = async (items, batchSize) => {
  const result = [];

  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);

    const batchResults = await Promise.all(
      batch.map(async ({ location_area }) => {
        try {
          const data = await httpGet(location_area.url);
          if (!data?.location?.url) {
            throw new Error("No location area URL found");
          }
          const location = await httpGet(data.location.url);
          const locationMethods = data.encounter_method_rates.map((method) => {
            return {
              name: method.encounter_method.name,
            };
          });
          const enName = location.names.find(
            (name) => name.language.name === "en"
          );
          // console.log("Location Methods:", locationMethods);
          return {
            locationAttributes: {
              location: enName ? enName.name : location.names[0].name,
              method: locationMethods,
            },
          };
        } catch (error) {
          return { error: error.message };
        }
      })
    );
    result.push(...batchResults);
  }

  return result;
};

exports.getPokemonByNameId = async (args) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${args}`;
  console.log("URL:", url);
  const res = await httpGet(url);
  const pokemonLocationList = await httpGet(res.location_area_encounters);
  const locationDetails = await fetchBatches(pokemonLocationList, 5);
  const speciesData = await httpGet(res.species.url);
  const speciesDetailsEn = {
    flavorText: speciesData.flavor_text_entries.find(
      (ft) => ft.language.name === "en"
    )?.flavor_text,
    genus: speciesData.genera.find((gen) => gen.language.name === "en")?.genus,
    habitat: speciesData.habitat?.name,
    speciesName: speciesData.names.find((name) => name.language.name === "en")
      ?.name,
    evolvesFrom: await httpGet(speciesData.evolves_from_species?.url).then(
      (data) => data.names.find((name) => name.language.name === "en")?.name
    ),
  };
  const pokemonData = {
    id: res.id,
    name: res.name,
    speciesDetails: speciesDetailsEn,
    locationDetails,
  };
  return pokemonData;
};
