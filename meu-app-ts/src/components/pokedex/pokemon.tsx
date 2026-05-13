import { Text, View, Image } from "react-native";

import type { IPokemonDetails } from "../../interfaces";

import { styles } from "./styles";

interface Props {
  pokemon: IPokemonDetails;
}

export const PokemonCard = ({ pokemon }: Props) => {
  return (
    <View style={styles.card}>
      <Image
        source={{
          uri: pokemon.sprites.front_default,
        }}
        style={styles.image}
      />
      <Text style={styles.name}>{pokemon.id}</Text>
      <Text style={styles.name}>{pokemon.name}</Text>
    </View>
  );
};
