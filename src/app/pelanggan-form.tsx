import { getAuthSession } from "@/services/authService";
import {
  createPelangganApi,
  fetchDetailPelangganApi,
  updatePelangganApi,
} from "@/services/pelangganService";
import { produkStyles } from "@/styles/produkStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function PelangganFormScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const isEdit = Boolean(id);
  const pelangganId = Number(id);

  const [kode, setKode] = useState("");
  const [nama, setNama] = useState("");
  const [noHp, setNoHp] = useState("");
  const [email, setEmail] = useState("");
  const [alamat, setAlamat] = useState("");
  const [loadingInit, setLoadingInit] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    const load = async () => {
      try {
        const session = await getAuthSession();
        if (!session?.token) {
          router.replace("/login");
          return;
        }
        const res = await fetchDetailPelangganApi(session.token, pelangganId);
        const p = res.data;
        setKode(p.kode_pelanggan);
        setNama(p.nama_pelanggan);
        setNoHp(p.no_hp || "");
        setEmail(p.email || "");
        setAlamat(p.alamat || "");
      } catch (error) {
        Alert.alert(
          "Error",
          error instanceof Error ? error.message : "Gagal memuat data.",
        );
      } finally {
        setLoadingInit(false);
      }
    };
    load();
  }, [isEdit, pelangganId]);

  const handleSimpan = async () => {
    if (!kode.trim() || !nama.trim()) {
      Alert.alert(
        "Input Belum Lengkap",
        "Kode dan nama pelanggan wajib diisi.",
      );
      return;
    }
    setSaving(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }
      const payload = {
        kode_pelanggan: kode.trim(),
        nama_pelanggan: nama.trim(),
        no_hp: noHp.trim(),
        email: email.trim(),
        alamat: alamat.trim(),
      };
      const res = isEdit
        ? await updatePelangganApi(session.token, pelangganId, payload)
        : await createPelangganApi(session.token, payload);
      Alert.alert("Berhasil", res.message, [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert(
        "Simpan Gagal",
        error instanceof Error ? error.message : "Gagal menyimpan.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loadingInit) {
    return (
      <View
        style={[
          produkStyles.container,
          { justifyContent: "center", alignItems: "center" },
        ]}
      >
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={produkStyles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen
        options={{ title: isEdit ? "Edit Pelanggan" : "Tambah Pelanggan" }}
      />
      <ScrollView
        contentContainerStyle={produkStyles.formScroll}
        keyboardShouldPersistTaps="handled"
      >
        <View style={produkStyles.formCard}>
          <View>
            <Text style={produkStyles.label}>Kode Pelanggan *</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Contoh: PLG-001"
              placeholderTextColor="#94A3B8"
              autoCapitalize="characters"
              value={kode}
              onChangeText={setKode}
            />
          </View>
          <View>
            <Text style={produkStyles.label}>Nama Pelanggan *</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="Nama lengkap"
              placeholderTextColor="#94A3B8"
              value={nama}
              onChangeText={setNama}
            />
          </View>
          <View>
            <Text style={produkStyles.label}>No. HP / WhatsApp</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="08xxxxxxxxxx"
              placeholderTextColor="#94A3B8"
              keyboardType="phone-pad"
              value={noHp}
              onChangeText={setNoHp}
            />
          </View>
          <View>
            <Text style={produkStyles.label}>Email</Text>
            <TextInput
              style={produkStyles.inputBox}
              placeholder="nama@email.com"
              placeholderTextColor="#94A3B8"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>
          <View>
            <Text style={produkStyles.label}>Alamat</Text>
            <TextInput
              style={produkStyles.textAreaBox}
              placeholder="Alamat lengkap..."
              placeholderTextColor="#94A3B8"
              multiline
              value={alamat}
              onChangeText={setAlamat}
            />
          </View>
        </View>

        <TouchableOpacity
          style={[
            produkStyles.submitButton,
            saving && produkStyles.submitButtonDisabled,
          ]}
          activeOpacity={0.85}
          disabled={saving}
          onPress={handleSimpan}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Ionicons name="save-outline" size={20} color="#FFFFFF" />
              <Text style={produkStyles.submitButtonText}>
                {isEdit ? "Simpan Perubahan" : "Simpan Pelanggan"}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
