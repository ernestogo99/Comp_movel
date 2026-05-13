import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import LikeButton from "./src/components/events/likebutton";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.columnLeft}>
        <View
          style={[styles.box, { flexGrow: 2, backgroundColor: "#9B59B6" }]}
        />
        <View
          style={[styles.box, { flexGrow: 3, backgroundColor: "#3498DB" }]}
        />
        <View
          style={[styles.box, { flexGrow: 3, backgroundColor: "#5B6FCB" }]}
        />
      </View>
      <View style={styles.columnRight}>
        <View
          style={[styles.box, { flexGrow: 2, backgroundColor: "#A8D8F0" }]}
        />
        <View
          style={[styles.box, { flexGrow: 5, backgroundColor: "#00BCD4" }]}
        />
        <View
          style={[styles.box, { flexGrow: 1, backgroundColor: "#7B1FA2" }]}
        />
      </View>
      <LikeButton></LikeButton>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    padding: 4,
    gap: 4,
  },
  columnLeft: {
    flexGrow: 1,
    flexDirection: "column",
    gap: 4,
  },
  columnRight: {
    flexGrow: 1,
    flexDirection: "column",
    gap: 4,
  },
  box: {
    borderRadius: 4,
  },
});
