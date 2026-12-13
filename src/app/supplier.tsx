import { getAuthSession } from "@/services/authService";
import {
  deleteSupplierApi,
  fetchSupplierApi,
  SupplierData,
} from "@/services/supplierService";
import { produkStyles } from "@/styles/produkStyles";
import { Ionicons } from "@expo/vector-icons";
import { router, Stack, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function SupplierScreen() {
  const [daftar, setDaftar] = useState<SupplierData[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async (kataCari: string, isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    try {
      const session = await getAuthSession();
      if (!session?.token) {
        router.replace("/login");
        return;
      }
      const res = await fetchSupplierApi(session.token, kataCari);
      setDaftar(res.data);
    } catch (error) {
      Alert.alert(
        "Terjadi Kesalahan",
        error instanceof Error ? error.message : "Gagal memuat supplier.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadData(search);
    }, [loadData, search]),
  );

  const handleHapus = (item: SupplierData) => {
    Alert.alert(
      "Hapus Supplier",
      `Yakin ingin menghapus ${item.nama_supplier}?`,
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Hapus",
          style: "destructive",
          onPress: async () => {
            try {
              const session = await getAuthSession();
              if (!session?.token) return;
              await deleteSupplierApi(session.token, item.id);
              loadData(search);
            } catch (error) {
              Alert.alert(
                "Hapus Gagal",
                error instanceof Error ? error.message : "Gagal menghapus.",
              );
            }
          },
        },
      ],
    );
  };

  const renderItem = ({ item }: { item: SupplierData }) => (
    <View style={produkStyles.productCard}>
      <View style={produkStyles.productThumb}>
        <Ionicons name="business-outline" size={30} color="#D97706" />
      </View>
      <View style={produkStyles.productBody}>
        <View style={produkStyles.codeBadge}>
          <Text style={produkStyles.codeBadgeText}>{item.kode_supplier}</Text>
        </View>
        <Text style={produkStyles.productTitle} numberOfLines={1}>
          {item.nama_supplier}
        </Text>
        <Text style={produkStyles.productCategory} numberOfLines={1}>
          {item.nama_kontak ? `${item.nama_kontak} • ` : ""}
          {item.no_hp}
        </Text>
        <View style={produkStyles.bottomActionRow}>
          <Text style={produkStyles.priceBuy} numberOfLines={1}>
            {item.email || ""}
          </Text>
          <View style={produkStyles.actionButtons}>
            <TouchableOpacity
              style={produkStyles.btnEdit}
              onPress={() =>
                router.push({
                  pathname: "/supplier-form",
                  params: { id: String(item.id) },
                } as never)
              }
            >
              <Ionicons name="create-outline" size={17} color="#2563EB" />
            </TouchableOpacity>
            <TouchableOpacity
              style={produkStyles.btnDelete}
              onPress={() => handleHapus(item)}
            >
              <Ionicons name="trash-outline" size={17} color="#DC2626" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  return (
    <View style={produkStyles.container}>
      <Stack.Screen options={{ title: "Data Supplier" }} />
      <View style={produkStyles.headerSection}>
        <View style={produkStyles.searchBox}>
          <Ionicons name="search" size={18} color="#64748B" />
          <TextInput
            style={produkStyles.searchInput}
            placeholder="Cari nama, kode, kontak, atau no HP..."
            placeholderTextColor="#94A3B8"
            value={search}
            onChangeText={setSearch}
          />
        </View>
      </View>

      {loading ? (
        <View style={produkStyles.emptyBox}>
          <ActivityIndicator size="large" color="#2563EB" />
        </View>
      ) : (
        <FlatList
          data={daftar}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderItem}
          contentContainerStyle={produkStyles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={() => loadData(search, true)}
              colors={["#2563EB"]}
            />
          }
          ListEmptyComponent={
            <View style={produkStyles.emptyBox}>
              <Ionicons name="business-outline" size={44} color="#94A3B8" />
              <Text style={produkStyles.emptyTitle}>Belum ada supplier</Text>
            </View>
          }
        />
      )}

      <TouchableOpacity
        style={produkStyles.fabButton}
        activeOpacity={0.85}
        onPress={() => router.push("/supplier-form" as never)}
      >
        <Ionicons name="add" size={22} color="#FFFFFF" />
        <Text style={produkStyles.fabText}>Tambah</Text>
      </TouchableOpacity>
    </View>
  );
}
