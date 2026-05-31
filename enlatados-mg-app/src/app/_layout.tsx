import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="dashboard" />
      <Stack.Screen name="perfil" />
      <Stack.Screen name="usuarios" />
      <Stack.Screen name="clientes" />
      <Stack.Screen name="almacen" />
      <Stack.Screen name="repartidores" />
      <Stack.Screen name="vehiculos" />
      <Stack.Screen name="pedidos" />
      <Stack.Screen name="reportes" />
      <Stack.Screen name="carga-masiva" />
    </Stack>
  );
}
