import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meu Primeiro App Expo</Text>
      <Text style={styles.subtitle}>Construindo interfaces no React Native</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#95d3f3", // Azul claro
    justifyContent: "center",
    alignItems: "center",
  },
  
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "white",
  },

  subtitle: {
    fontSize: 26,
    color: "white",
  },

});