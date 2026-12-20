import { StyleSheet, Text, View } from "react-native";

// Props (title, description) diterima dari komponen induk App
function ServiceCard({ title, description }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text>{description}</Text>
    </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Portal Laboratorium</Text>
      <ServiceCard
        title="Ruang Praktikum"
        description="Periksa jadwal sebelum datang."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  card: { padding: 16, borderWidth: 1, borderRadius: 8 },
  cardTitle: { fontSize: 18, fontWeight: "bold" },
});
