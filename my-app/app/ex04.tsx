import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";


export default function Index() {
  const router = useRouter();
  
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex01")}>
        <Text style={styles.buttonText}>Exercício 01</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex02")}>
        <Text style={styles.buttonText}>Exercício 02</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex03")}>
        <Text style={styles.buttonText}>Exercício 03</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex04")}>
        <Text style={styles.buttonText}>Exercício 04</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex05")}>
        <Text style={styles.buttonText}>Exercício 05</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex06")}>
        <Text style={styles.buttonText}>Exercício 06</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex07")}>
        <Text style={styles.buttonText}>Exercício 07</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex08")}>
        <Text style={styles.buttonText}>Exercício 08</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex09")}>
        <Text style={styles.buttonText}>Exercício 09</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/ex10")}>
        <Text style={styles.buttonText}>Exercício 10</Text>
      </TouchableOpacity>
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

 button: {
  paddingVertical: 8,
  paddingHorizontal: 80,
  backgroundColor: "#3f6fff",
  justifyContent: "center",
  alignItems: "center",
  marginVertical: 5,
  borderRadius: 5,
  alignSelf: "center"

},

 buttonText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},


});