import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

// Local state management example in React Native using the useState hook.
export default function App() {
  // count holds the current value; setCount updates it and triggers a re-render.
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Practice Counter (React Native)</Text>
      <Text style={styles.counter}>Practice count: {count}</Text>

      <View style={styles.buttonGroup}>
        <Button title="Increment" onPress={() => setCount((prev) => prev + 1)} />
        <Button title="Reset" color="#6b7280" onPress={() => setCount(0)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  title: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  counter: { fontSize: 16, marginBottom: 20 },
  buttonGroup: { flexDirection: "row", gap: 12 },
});
