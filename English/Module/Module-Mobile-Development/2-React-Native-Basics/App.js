import { StyleSheet, Text, View } from "react-native";

// Props (title, description) are passed down from the parent App component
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
      <Text style={styles.heading}>Laboratory Portal</Text>
      <ServiceCard
        title="Practical Lab Rooms"
        description="Verify scheduled hours before visiting the lab."
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center" },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 16 },
  card: { padding: 16, borderWidth: 1, borderColor: "#ccc", borderRadius: 8 },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 4 },
});
