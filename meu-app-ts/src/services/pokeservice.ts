import type { IPokemon, IPokemonDetails } from "../interfaces";

interface IPokemonResponse {
  results: IPokemon[];
}

export const API_BASE_URL = "https://pokeapi.co/api/v2";

const getPokemons = async (): Promise<IPokemon[] | Error> => {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemon?limit=152`);

    const data: IPokemonResponse = await response.json();

    if (data.results) {
      return data.results;
    }

    throw new Error("Erro ao buscar pokémons");
  } catch (error: any) {
    return new Error(error.message || "Erro ao buscar pokémons");
  }
};

const getPokemonByName = async (
  name: string,
): Promise<IPokemonDetails | Error> => {
  try {
    const response = await fetch(`${API_BASE_URL}/pokemon/${name}`);

    const data: IPokemonDetails = await response.json();

    if (data) {
      return data;
    }

    throw new Error("Erro ao buscar detalhes");
  } catch (error: any) {
    return new Error(error.message || "Erro ao buscar detalhes");
  }
};

export const pokemonService = {
  getPokemons,
  getPokemonByName,
};
