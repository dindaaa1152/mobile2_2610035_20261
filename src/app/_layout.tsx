import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* Layar pembuka & autentikasi menggunakan tampilan full-screen modern */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ headerShown: false }} />

      {/* Grup Bottom Navigation (5 Tab) setelah berhasil login */}
      <Stack.Screen
        name="(tabs)"
        options={{
          headerShown: false,
          gestureEnabled: false,
        }}
      />

      {/* BARU: Layar Form Tambah/Edit Produk */}
      <Stack.Screen
        name="produk-form"
        options={{
          title: "Form Data Produk",
          headerStyle: { backgroundColor: "#FFFFFF" },
          headerTintColor: "#0F172A",
          headerShadowVisible: false,
        }}
      />

      <Stack.Screen name="pelanggan" />
      <Stack.Screen name="pelanggan-form" />
      <Stack.Screen name="supplier" />
      <Stack.Screen name="supplier-form" />
    </Stack>
  );
}
