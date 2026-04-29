//CONTEÚDO INICIAL DO ARQUVIO
//import { Text, View } from "react-native";
//
//export default function Index() { //export para todos poderem visualizar
//  return ( 
//    <View //primeiro componente, tudo que vou enxergar na tela está dentro de View
//      style={{
//        flex: 1,
//        justifyContent: "center",
//        alignItems: "center",
//      }}
//    >
//      <Text>Edit app/index.tsx to edit this screen.</Text> {/*segundo componente, mensagme que vem por padrão no localhost:8081*/}
//      <Text>Teste Isadora</Text>
//    </View>
//  );
//}


//CONTEÚDO DA AULA
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Título</Text>
      <Text style={styles.subtitle}>Subtítulo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#b7bdc0", // Azul claro
    justifyContent: "center",
    alignItems: "center",
  },
  
  title: {
    fontSize: 36,
    fontWeight: "bold",
  },

  subtitle: {
    fontSize: 26,
    color: "green",
  },

});