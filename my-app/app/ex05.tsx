import { useRouter } from "expo-router";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";


export default function Index() {
  const router = useRouter();
  
  return (
    <View style={styles.container}>
    <Text style={styles.login}>Login</Text>

<TextInput
  style={styles.enter}
  placeholder="E-mail"
/>

<TextInput
  style={styles.enter}
  placeholder="Senha"
  secureTextEntry
/>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

    <Text style={styles.subtitle}>Esqueci minha senha</Text>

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
  paddingVertical: 12,
  paddingHorizontal: 110,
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

  subtitle: {
    fontSize: 14,
    color: "#3f6fff",
  },

  login: {
    fontSize: 26,
    fontWeight: "bold",
    color: "black",
  },

  enter: {
  fontSize: 18,
  color: "black",
  borderWidth: 1,
  borderColor: "#ccc",
  width: "20%",
  padding: 10,
  borderRadius: 6,
  marginVertical: 10,
},

});