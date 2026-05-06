import React, { useEffect, useState } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { useCallback } from "react";
import {
  View,
  Text,
  SafeAreaView,
  Alert,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from "react-native";
import axios from "axios";
import Config from "../Config";
const BASE_URL = Config.BASE_URL;
const API_KEY = Config.API_KEY;

const Riwayat = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await axios.get(BASE_URL, {
        headers: {
          apikey: API_KEY,
          Authorization: `Bearer ${API_KEY}`,
        },
      });
      setData(res.data);
    } catch (err) {
      Alert.alert("Error", "Gagal ambil data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [])
  );

const categoryColors = {
  "Kendala Mesin": "#BE123C",
  Fasilitas: "#2563EB",
};

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.item} activeOpacity={0.8}>
      <View style={styles.detail}>
        <Text>Pelapor : {item.pelapor}</Text>
        <Text>ID Kereta : {item.id_kereta}</Text>
        <Text>Deskripsi : </Text>
        <Text>{item.deskripsi}</Text>
      </View>
      <View style={styles.label}>
        <View style={[styles.kategori, { backgroundColor: categoryColors[item.kategori] }]}> 
          <Text style={styles.labelText}>{item.kategori}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.content}
        ListHeaderComponent={<Text style={styles.header}>Riwayat Keluhan Kereta Api</Text>}
        ListEmptyComponent={loading ? <Text style={styles.loadingText}>Memuat data...</Text> : <Text style={styles.emptyText}>Tidak ada data</Text>}
      />
    </SafeAreaView>
  );
};

export default Riwayat;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  content: {
    padding: 20,
  },
  header: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#1F2937",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
  },
  detail: {
    flex: 1,
  },

  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111827",
    marginBottom: 6,
  },

  label: {
    alignItems: "flex-end",
    marginRight: 10,
  },
  kategori: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    marginBottom: 8,
  },
  labelText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
  loadingText: {
    textAlign: "center",
    marginTop: 40,
    color: "#6B7280",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 40,
    color: "#6B7280",
  },
});
