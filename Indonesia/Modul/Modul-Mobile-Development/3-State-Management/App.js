import React, { useState } from "react";
import { View, Text, Button, StyleSheet } from "react-native";

// Contoh State Management lokal di React Native menggunakan hook useState.
export default function App() {
  // count menyimpan nilai state saat ini; setCount memperbarui nilai dan memicu render ulang.
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Penghitung Latihan (React Native)</Text>
      <Text style={styles.counter}>Jumlah latihan: {count}</Text>

      <View style={styles.buttonGroup}>
        <Button title="Tambah" onPress={() => setCount((prev) => prev + 1)} />
        <Button title="Atur ulang" color="#6b7280" onPress={() => setCount(0)} />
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
