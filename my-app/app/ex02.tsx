import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>

      <Image
        source={require("../assets/images/pictures/ex02.png")}
        style={styles.image}
      /> <br></br>
      
      <Text style={styles.title}>Isadora Zanardo</Text>
      <Text style={styles.subtitle}>Desenvolvedor Mobile | React Native</Text>

     </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#edeef3f3",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    width: "35%",
    height: 350,
    borderRadius: 20,
    elevation: 20,
    boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.3)"
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "black",
  },

  subtitle: {
    fontSize: 18,
    color: "gray",
  },

  image: {
  width: 150,
  height: 150,
  borderRadius: 120,
}

});