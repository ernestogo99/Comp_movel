import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { styles } from "./styles";

export default MyFlexbox = () => {
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text style={styles.boxText}>Caixa 1</Text>
      </View>
      <View style={styles.box}>
        <Text style={styles.boxText}>Caixa 2</Text>
      </View>
      <View style={styles.box}>
        <Text style={styles.boxText}>Caixa 3</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
};
