import { useState } from "react";
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import axios from "axios";
import Config from "../Config";

const kategoriOptions = ["Kendala Mesin", "Fasilitas"];
const BASE_URL = Config.BASE_URL;
const API_KEY = Config.API_KEY;

export default function ReportFormScreen() {
  const [namaPelapor, setNamaPelapor] = useState("");
  const [idKereta, setIdKereta] = useState("");
  const [selectedKategori, setSelectedKategori] = useState(kategoriOptions[0]);
  const [deskripsi, setDeskripsi] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [loading, setLoading] = useState(false);

  const isValid = namaPelapor.trim() !== "" && idKereta.trim() !== "" && deskripsi.trim().length >= 20;

  const handleSubmit = async () => {
    if (!isValid) {
      return;
    }

    setLoading(true);
    try {
      const data = {
        pelapor: namaPelapor.trim(),
        id_kereta: idKereta.trim(),
        kategori: selectedKategori,
        deskripsi: deskripsi.trim(),
      };

      await axios.post(BASE_URL, data, {
        headers: {
          apikey: API_KEY,
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json",
        },
      });

      Alert.alert("Berhasil", "Laporan berhasil dikirim!");
      setNamaPelapor("");
      setIdKereta("");
      setSelectedKategori(kategoriOptions[0]);
      setDeskripsi("");
      setShowDropdown(false);
    } catch (error) {
      Alert.alert("Error", "Gagal mengirim laporan. Coba lagi.");
      console.error("Submit error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Form Laporan Keluhan</Text>
        <Text style={styles.label}>Nama Pelapor</Text>
        <TextInput
          value={namaPelapor}
          onChangeText={setNamaPelapor}
          placeholder="Nama Pelapor"
          style={styles.input}
        />

        <Text style={styles.label}>ID Kereta</Text>
        <TextInput
          value={idKereta}
          onChangeText={setIdKereta}
          placeholder="Sancaka 123"
          style={styles.input}
        />

        <Text style={styles.label}>Kategori</Text>
        <TouchableOpacity style={styles.dropdown} onPress={() => setShowDropdown((prev) => !prev)}>
          <Text style={styles.dropdownText}>{selectedKategori}</Text>
          <MaterialIcons name={showDropdown ? "keyboard-arrow-up" : "keyboard-arrow-down"} size={24} color="#555" />
        </TouchableOpacity>
        {showDropdown && (
          <View style={styles.dropdownList}>
            {kategoriOptions.map((item) => (
              <TouchableOpacity
                key={item}
                style={styles.dropdownItem}
                onPress={() => {
                  setSelectedKategori(item);
                  setShowDropdown(false);
                }}>
                <Text>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <Text style={styles.label}>Deskripsi</Text>
        <TextInput
          value={deskripsi}
          onChangeText={setDeskripsi}
          placeholder="Minimal 20 karakter"
          multiline
          numberOfLines={4}
          style={[styles.input, styles.textArea]}
        />
        <Text style={styles.hint}>{deskripsi.trim().length} / 20 karakter</Text>

        <TouchableOpacity
          style={[styles.button, !isValid && styles.buttonDisabled]}
          onPress={handleSubmit}
          disabled={!isValid || loading}>
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>Kirim</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4ff",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1c242eff",
  },
  label: {
    fontSize: 14,
    marginBottom: 8,
    color: "#232831ff",
  },
  input: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 8,
    marginBottom: 16,
    color: "#111827",
  },
  textArea: {
    minHeight: 120,
    textAlignVertical: "top",
  },
  dropdown: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "white",
    borderColor: "#D1D5DB",
      borderRadius: 8,
    padding: 16,
    marginBottom: 0,
  },
  dropdownText: {
    color: "#111827",
  },
  dropdownList: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    marginBottom: 16,
    overflow: "hidden",
  },
  dropdownItem: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  hint: {
    color: "#191a1dff",
    marginTop: 4,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#002ba0ff",
    padding: 16,
    alignItems: "center",
  },
  buttonDisabled: {
    backgroundColor: "#92b6e8ff",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
