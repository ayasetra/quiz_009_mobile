import { useState, useEffect } from "react";
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ScrollView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.title}>Dashboard Keluhan Kereta Api</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Selamat Datang</Text>
          <Text style={styles.cardText}>
            Aplikasi ini digunakan untuk mencatat keluhan pengguna layanan transportasi umum kereta api.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f3f3ff",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  headerRow: {
    marginTop: 211,
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1A1A1A",
  },
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  cardText: {
    color: "#4A4A4A",
    lineHeight: 20,
  },
  statsCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    marginHorizontal: 4,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
  },
  statLabel: {
    marginTop: 8,
    color: "#6B7280",
    textAlign: "center",
  },
  infoCard: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },
  infoText: {
    color: "#4A4A4A",
    marginBottom: 8,
    lineHeight: 20,
  },
  footerText: {
    color: "#666",
    marginTop: 10,
  },
});

