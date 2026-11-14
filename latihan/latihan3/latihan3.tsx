import { Image, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      {/* Kotak 1: Foto Profil */}
      <View style={[styles.box, styles.boxRed]}>
        <Image
          source={require("../../assets/images/foto_saya1.png")}
          style={styles.boxImage}
          resizeMode="cover"
        />
      </View>

      {/* Kotak 2: Hijau */}
      <View style={[styles.box, styles.boxGreen]}>
        <Text style={styles.text}>2</Text>
      </View>

      {/* Kotak 3: Biru */}
      <View style={[styles.box, styles.boxBlue]}>
        <Text style={styles.text}>3</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ecf0f1",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
  },

  box: {
    width: 80,
    height: 80,
    justifyContent: "center",
    alignItems: "center",
  },

  boxRed: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: "hidden",
    backgroundColor: "#e74c3c",
  },

  boxGreen: {
    backgroundColor: "#2ecc71",
  },

  boxBlue: {
    backgroundColor: "#3498db",
  },

  boxImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },

  text: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "bold",
  },
});
