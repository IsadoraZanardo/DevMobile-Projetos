import { useRouter } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function Index() {
  const router = useRouter();
  
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      <Text style={styles.title}>Explorando o Universo</Text>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          {"O Universo é vasto e misterioso, repleto de\n" +
           "galáxias, estrelas e planetas ainda\n" +
           "desconhecidos."}
        </Text>

        <Image
          source={require("../assets/images/pictures/ex06.png")}
          style={styles.image}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.subtitle}>
          {"Cientistas estudam o espaço há séculos,\n" +
           "utilizando telescópios e sondas espaciais.\n"}
        </Text>

        <Image
          source={require("../assets/images/pictures/ex06.png")}
          style={styles.image}
        />
      </View>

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