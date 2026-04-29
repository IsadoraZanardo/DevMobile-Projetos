import { router } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Aba2() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Notificações</Text>
            <Ionicons name="checkmark-done" size={22} color="#2563EB" />
          </View>

          {/* Filtros */}
          <View style={styles.filters}>
            {filterButton("Tudo", true)}
            {filterButton("Nova", false)}
            {filterButton("Resolvida", false)}
            {filterButton("Cancelada", false)}
          </View>

          <Text style={styles.section}>RECENTES</Text>

          {/* Notificação 1 */}
          {notificationCard(
            "Revisão de Projeto: App UI",
            "A entrega final do protótipo precisa ser revisada até às 18:00 de hoje.",
            "Agora"
          )}

          {/* Notificação 2 */}
          {notificationCard(
            "Novo comentário de Ana",
            "Adorei a nova paleta de cores primárias, vamos seguir com essa.",
            "15 min atrás"
          )}

          <Text style={styles.section}>ONTEM</Text>

          {notificationCard(
            "Reunião de Alinhamento",
            "Agendado para Amanhã às 09:00.",
            "23h atrás"
          )}
        </ScrollView>
      </View>
    </View>
  );
}

/* ---------- COMPONENTES AUXILIARES ---------- */

function filterButton(label: string, active: boolean) {
  return (
    <Pressable
      style={[styles.filterBtn, active && styles.filterBtnActive]}
    >
      <Text
        style={[
          styles.filterText,
          active && styles.filterTextActive,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function notificationCard(
  title: string,
  description: string,
  time: string
) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Ionicons name="document-text" size={20} color="#2563EB" />
        <View style={{ marginLeft: 10, flex: 1 }}>
          <Text style={styles.cardTitle}>{title}</Text>
          <Text style={styles.cardTime}>{time}</Text>
        </View>
      </View>

      <Text style={styles.cardDescription}>{description}</Text>

      <View style={styles.actions}>
        <Pressable style={styles.grayButton}>
          <Text style={styles.grayText}>Lida</Text>
        </Pressable>

        <Pressable style={styles.blueButton}>
          <Text style={styles.blueText}>Resolvida</Text>
        </Pressable>

        <Pressable style={styles.redButton}>
          <Text style={styles.redText}>Cancelar</Text>
        </Pressable>
      </View>
    </View>
  );
}

/* ---------- ESTILOS ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
  },

  content: {
    width: "100%",
    maxWidth: 420,
    flex: 1,
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
  },

  filters: {
    flexDirection: "row",
    marginBottom: 15,
  },

  filterBtn: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: "#E5E7EB",
    borderRadius: 20,
    marginRight: 8,
  },

  filterBtnActive: {
    backgroundColor: "#2563EB",
  },

  filterText: {
    fontSize: 12,
    color: "#374151",
  },

  filterTextActive: {
    color: "#fff",
  },

  section: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
    marginVertical: 10,
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 15,
    marginBottom: 15,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  cardTitle: {
    fontWeight: "600",
  },

  cardTime: {
    fontSize: 12,
    color: "#6B7280",
  },

  cardDescription: {
    color: "#4B5563",
    marginBottom: 12,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  grayButton: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  blueButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  redButton: {
    backgroundColor: "#FEE2E2",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
  },

  grayText: {
    fontSize: 12,
    color: "#374151",
  },

  blueText: {
    fontSize: 12,
    color: "#fff",
  },

  redText: {
    fontSize: 12,
    color: "#DC2626",
  },
});