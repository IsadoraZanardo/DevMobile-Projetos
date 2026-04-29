//CONTEÚDO INICIAL DO ARQUVIO
//trabalha com as rotas, redirecionamento e estruturação das páginas
//import { Stack } from "expo-router";
//
//export default function RootLayout() {
//  return <Stack />;
//}


//CONTEÚDO DA AULA 
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Home" }} />; {/*Nomear a página index como Home*/}
      <Stack.Screen name="ex01" options={{ title: "Exercício 01" }} />; {/*Nomear a página ex01 como Exercicio01*/}
      <Stack.Screen name="ex02" options={{ title: "Exercício 02" }} />; {/*Nomear a página ex02 como Exercicio02*/}
      <Stack.Screen name="ex03" options={{ title: "Exercício 03" }} />; {/*Nomear a página ex03 como Exercicio03*/}
      <Stack.Screen name="ex04" options={{ title: "Exercício 04" }} />; {/*Nomear a página ex04 como Exercicio04*/}
      <Stack.Screen name="ex05" options={{ title: "Exercício 05" }} />; {/*Nomear a página ex05 como Exercicio05*/}
      <Stack.Screen name="ex06" options={{ title: "Exercício 06" }} />; {/*Nomear a página ex06 como Exercicio06*/}
      <Stack.Screen name="ex07" options={{ title: "Exercício 07" }} />; {/*Nomear a página ex07 como Exercicio07*/}
      <Stack.Screen name="ex08" options={{ title: "Exercício 08" }} />; {/*Nomear a página ex08 como Exercicio08*/}
      <Stack.Screen name="ex09" options={{ title: "Exercício 09" }} />; {/*Nomear a página ex07 como Exercicio09*/}
      <Stack.Screen name="ex10" options={{ title: "Exercício 10" }} />; {/*Nomear a página ex08 como Exercicio10*/}
    </Stack>
  );
}