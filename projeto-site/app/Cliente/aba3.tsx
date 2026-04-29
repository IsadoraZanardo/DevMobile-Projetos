import { router } from "expo-router";
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Switch,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from "react-native";

export default function aba3() {
  const [notificacoes, setNotificacoes] = useState<boolean>(true);
  const [modoEscuro, setModoEscuro] = useState<boolean>(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.titulo}>Configurações</Text>

        {/* Perfil */}
        <View style={styles.perfilContainer}>
          <View style={styles.avatar} />
          <View>
            <Text style={styles.nome}>Lucas Silva</Text>
            <Text style={styles.email}>lucas.silva@exemplo.com</Text>
          </View>
        </View>

        {/* Card Trocar Senha */}
        <View style={styles.card}>
          <Text style={styles.cardTitulo}>Trocar Senha</Text>

          <Text style={styles.label}>Senha Atual</Text>
          <TextInput
            style={styles.input}
            placeholder="Sua senha atual"
            secureTextEntry
          />

          <Text style={styles.label}>Nova Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Mínimo 8 caracteres"
            secureTextEntry
          />

          <Text style={styles.label}>Confirmar Nova Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="Repita a nova senha"
            secureTextEntry
          />

          <TouchableOpacity style={styles.botaoPrimario}>
            <Text style={styles.botaoTexto}>Atualizar Senha</Text>
          </TouchableOpacity>
        </View>

        {/* Preferências */}
        <Text style={styles.subtitulo}>PREFERÊNCIAS</Text>

        <View style={styles.card}>
          <View style={styles.switchContainer}>
            <Text style={styles.switchTexto}>Notificações Push</Text>
            <Switch
              value={notificacoes}
              onValueChange={setNotificacoes}
            />
          </View>

          <View style={styles.switchContainer}>
            <Text style={styles.switchTexto}>Modo Escuro</Text>
            <Switch
              value={modoEscuro}
              onValueChange={setModoEscuro}
            />
          </View>
        </View>

        {/* Sair */}
        <TouchableOpacity
          style={styles.botaoSecundario}
          onPress={() => router.push("/")}
        >
          <Text style={styles.botaoSecundarioTexto}>Sair da Conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f4f7",
  },
  content: {
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  perfilContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#d1d5db",
    marginRight: 12,
  },
  nome: {
    fontSize: 16,
    fontWeight: "600",
  },
  email: {
    fontSize: 14,
    color: "#6b7280",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
    elevation: 2,
  },
  cardTitulo: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    marginBottom: 4,
    marginTop: 10,
  },
  input: {
    backgroundColor: "#f3f4f6",
    borderRadius: 8,
    padding: 12,
  },
  botaoPrimario: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 8,
    marginTop: 16,
    alignItems: "center",
  },
  botaoTexto: {
    color: "#ffffff",
    fontWeight: "600",
  },
  subtitulo: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#6b7280",
    marginBottom: 8,
  },
  switchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  switchTexto: {
    fontSize: 14,
  },
  botaoSecundario: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  botaoSecundarioTexto: {
    color: "#ef4444",
    fontWeight: "600",
  },
});