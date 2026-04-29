import { User } from "@/models/User";
import { StyleSheet, Text, View } from "react-native";

type UserCardProps = {
  user: User;
};

export function UserCard({ user }: UserCardProps) {
  return (
    <View style={styles.card}>
      {/* USERNAME */}
      <Text style={styles.name}>{user.name}</Text>
      <Text style={styles.username}>@{user.username}</Text>

      {/* INFOS CONTATO */}
      <Text style={styles.section}>Contato</Text>
      <Text style={styles.info}>{user.email}</Text>
      <Text style={styles.info}>{user.phone}</Text>
      <Text style={styles.info}>{user.website}</Text>

      {/* ENDEREÇO */}
      <Text style={styles.section}>Endereço</Text>
      <Text style={styles.info}>
        {user.address.street}, {user.address.suite}
      </Text>
      <Text style={styles.info}>
        {user.address.city} - {user.address.zipcode}
      </Text>

      {/* LOCALIZAÇÃO */}
      <Text style={styles.section}>Localização</Text>
      <Text style={styles.info}>
        Lat: {user.address.geo.lat} | Lng: {user.address.geo.lng}
      </Text>

      {/* EMPRESA */}
      <Text style={styles.section}>Empresa</Text>
      <Text style={styles.info}>{user.company.name}</Text>
      <Text style={styles.info}>{user.company.catchPhrase}</Text>
      <Text style={styles.info}>{user.company.bs}</Text>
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
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
  },
  username: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 8,
  },
  section: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "700",
    color: "#eb25a6",
  },
  info: {
    fontSize: 14,
    color: "#334155",
    marginBottom: 2,
  },
});