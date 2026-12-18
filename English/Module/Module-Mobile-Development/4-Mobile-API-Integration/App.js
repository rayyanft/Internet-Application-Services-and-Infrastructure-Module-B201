import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, Button, StyleSheet } from "react-native";

// React Native (Expo) API integration example handling loading, success, empty, and error states.
export default function App() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  async function loadServices() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      if (!response.ok) {
        throw new Error(`Service returned status ${response.status}`);
      }
      const data = await response.json();
      setServices(data.slice(0, 5));
    } catch (err) {
      setError(err.message || "Failed to load data from server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadServices();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text style={styles.info}>Loading services...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>Error: {error}</Text>
        <Button title="Retry" onPress={loadServices} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Services List (Sample API)</Text>
      <FlatList
        data={services}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={<Text style={styles.info}>No services available.</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 48 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, gap: 12 },
  heading: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  card: { padding: 12, borderWidth: 1, borderColor: "#d1d5db", borderRadius: 8, marginBottom: 10 },
  cardTitle: { fontSize: 14 },
  info: { marginTop: 8, color: "#4b5563" },
  error: { color: "#b91c1c", textAlign: "center", marginBottom: 8 },
});
