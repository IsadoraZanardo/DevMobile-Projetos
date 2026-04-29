import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Clique Aqui</Text>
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
  paddingVertical: 12,
  paddingHorizontal: 30,
  backgroundColor: "#4914c5",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: 5,
  alignSelf: "center"

},

 buttonText: {
  color: "#fff",
  fontSize: 16,
  fontWeight: "bold",
},


});