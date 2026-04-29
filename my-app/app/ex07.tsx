import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text } from "react-native";

export default function Index() {
  const router = useRouter();
  
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.title}>Meus Aplicativos</Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#edeef3f3",
    padding: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "black",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },

  subtitle: {
    fontSize: 20,
    color: "#3f434e",
    textAlign: "center",
    marginBottom: 15,
  },

  image: {
    width: 400,
    height: 200,
    borderRadius: 20,
  },
});