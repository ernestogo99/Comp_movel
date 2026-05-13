import { StyleSheet, StatusBar } from "react-native";

export const styles = StyleSheet.create({
  container: {
    marginTop: StatusBar.currentHeight,
    paddingBottom: 20,
    paddingHorizontal: 16,
    backgroundColor: "#EF5350",
  },

  title: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "bold",
  },
});
