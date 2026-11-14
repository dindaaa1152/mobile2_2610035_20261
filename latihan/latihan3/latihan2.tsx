import { StyleSheet, Text, View } from "react-native";

export default function Latihan2() {
  return (
    <View style={styles.container}>
      {/* Kolom Kiri */}
      <View style={styles.leftColumn}>
        <Text style={styles.text}>Kolom Kiri</Text>
      </View>

      {/* Kolom Kanan */}
      <View style={styles.rightColumn}>
        <Text style={styles.text}>Kolom Kanan</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
  },
  leftColumn: {
    flex: 1,
    backgroundColor: "#575959",
    justifyContent: "center",
    alignItems: "center",
  },
  rightColumn: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000000",
  },
});
