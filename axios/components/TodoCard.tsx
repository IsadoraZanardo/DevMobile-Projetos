import { Todo } from "@/models/Todo";
import { StyleSheet, Text, View } from "react-native";

type TodoCardProps = {
  todo: Todo;
};

export function TodoCard({ todo }: TodoCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.id}>ToDo #{todo.id}</Text>
      <Text style={styles.title}>{todo.title}</Text>
      <Text
        style={[
          styles.status,
          { color: todo.completed ? "#16a34a" : "#c20505" },
        ]}
      >
        {todo.completed ? "Concluído" : "Pendente"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  id: {
    fontSize: 12,
    fontWeight: "700",
    color: "#eb25a6",
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0f172a",
    marginBottom: 8,
  },
  status: {
    fontSize: 14,
    fontWeight: "600",
  },
});