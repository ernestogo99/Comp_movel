import { useEffect, useState } from "react";

import { ScrollView, View } from "react-native";

import type { IPokemon, IPokemonDetails } from "../../interfaces";

import { styles } from "./styles";
import { pokemonService } from "../../services/pokeservice";
import { Header, PokemonCard } from "../../components";

export const Home = () => {
  const [pokemons, setPokemons] = useState<IPokemonDetails[]>([]);

  useEffect(() => {
    loadPokemons();
  }, []);

  const loadPokemons = async () => {
    const response = await pokemonService.getPokemons();

    if (response instanceof Error) {
      console.log(response.message);
      return;
    }

    const pokemonDetails = await Promise.all(
      response.map(async (pokemon: IPokemon) => {
        return await pokemonService.getPokemonByName(pokemon.name);
      }),
    );

    const formattedPokemons = pokemonDetails.filter(
      (pokemon): pokemon is IPokemonDetails => !(pokemon instanceof Error),
    );

    setPokemons(formattedPokemons);
  };

  return (
    <View style={styles.container}>
      <Header title="Pokédex" />
      <ScrollView>
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </ScrollView>
    </View>
  );
};
