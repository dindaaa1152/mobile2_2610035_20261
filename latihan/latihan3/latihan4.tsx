import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Profil() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Halaman Profil Mahasiswa</Text>

      <Link href="/" style={styles.navButton}>
        Kembali ke Halaman Utama
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 20,
  },
  navButton: {
    backgroundColor: "#072deb",
    color: "#ffffff",
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 8,
    fontWeight: "bold",
    overflow: "hidden",
  },
});
