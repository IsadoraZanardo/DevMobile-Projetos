import { router } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Aba1() {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>Olá, Bruno</Text>
              <Text style={styles.title}>Dashboard</Text>
            </View>

            <Pressable style={styles.addButton}>
              <Ionicons name="add" size={22} color="#fff" />
            </Pressable>
          </View>

          {/* Cards */}
          <View style={styles.cardsContainer}>
            {card("Novas", "24", "+12%", "notifications")}
            {card("Lidas", "142", "Estável", "mail-open")}
            {card("Resolvidas", "89", "+5%", "checkmark-circle")}
            {card("Canceladas", "7", "-2%", "close-circle")}
          </View>

          {/* Distribuição */}
          <View style={styles.chartBox}>
            <Text style={styles.sectionTitle}>Distribuição Semanal</Text>
            <Text style={styles.sectionSubtitle}>
              Volume de notificações por dia
            </Text>

            <View style={styles.chartPlaceholder}>
              <Text style={{ color: "#9CA3AF" }}>
                (Gráfico aqui futuramente 📊)
              </Text>
            </View>
          </View>

          {/* Atualizações */}
          <View style={styles.updatesHeader}>
            <Text style={styles.sectionTitle}>Atualizações Recentes</Text>
            <Text style={styles.link}>Ver Tudo</Text>
          </View>

          {updateItem(
            "Revisão de contrato pendente",
            "Há 5 minutos · Jurídico",
            "warning"
          )}

          {updateItem(
            "Nova tarefa: Design System",
            "Há 2 horas · Produto",
            "document-text"
          )}

          {updateItem(
            "Relatório mensal enviado",
            "Há 4 horas · Financeiro",
            "checkmark-circle"
          )}
        </ScrollView>
      </View>
    </View>
  );
}

/* ---------------- COMPONENTES AUXILIARES ---------------- */

function card(title: string, number: string, status: string, icon: any) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={22} color="#2563EB" />
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardNumber}>{number}</Text>
      <Text style={styles.cardStatus}>{status}</Text>
    </View>
  );
}

function updateItem(title: string, subtitle: string, icon: any) {
  return (
    <View style={styles.updateItem}>
      <Ionicons name={icon} size={22} color="#2563EB" />
      <View style={{ marginLeft: 10 }}>
        <Text style={styles.updateTitle}>{title}</Text>
        <Text style={styles.updateSubtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

function bottomItem(icon: any, label: string) {
  return (
    <View style={styles.bottomItem}>
      <Ionicons name={icon} size={22} color="#2563EB" />
      <Text style={styles.bottomLabel}>{label}</Text>
    </View>
  );
}

/* ---------------- ESTILOS ---------------- */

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
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },

  greeting: {
    color: "#6B7280",
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
  },

  addButton: {
    backgroundColor: "#2563EB",
    padding: 10,
    borderRadius: 12,
  },

  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },

  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 15,
    marginBottom: 15,
  },

  cardTitle: {
    marginTop: 5,
    color: "#6B7280",
  },

  cardNumber: {
    fontSize: 22,
    fontWeight: "700",
  },

  cardStatus: {
    color: "#10B981",
    fontSize: 12,
  },

  chartBox: {
    backgroundColor: "#fff",
    margin: 20,
    borderRadius: 14,
    padding: 15,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
  },

  sectionSubtitle: {
    color: "#6B7280",
    fontSize: 12,
    marginBottom: 10,
  },

  chartPlaceholder: {
    height: 120,
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },

  updatesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 10,
  },

  link: {
    color: "#2563EB",
  },

  updateItem: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 10,
    borderRadius: 12,
    alignItems: "center",
  },

  updateTitle: {
    fontWeight: "600",
  },

  updateSubtitle: {
    color: "#6B7280",
    fontSize: 12,
  },

  bottomNav: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#fff",
  },

  bottomItem: {
    alignItems: "center",
  },

  bottomLabel: {
    fontSize: 12,
    color: "#2563EB",
  },
});