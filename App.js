import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      
        <View style={[styles.bloco, {backgroundColor: "rgb(255, 68, 208)"}]}></View>
        <View style={[styles.bloco, {backgroundColor: "rgb(68, 255, 162)"}]}></View>
        <View style={[styles.bloco, {backgroundColor: "rgb(68, 202, 255)"}]}></View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff5f5",
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row-reverse",
    gap: 20,
  },

  bloco: {
    width: 110,
    height: 100,
    borderWidth: 2,
    borderColor: "rgb(248, 248, 248)",
    borderRadius: 12,

    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 10
  }
});
