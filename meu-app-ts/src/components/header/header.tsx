import { View, Text } from "react-native";

import { styles } from "./styles";

interface Props {
  title: string;
}

export const Header = ({ title }: Props) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};
