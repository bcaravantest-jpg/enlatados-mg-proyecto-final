import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { cerrarSesion, getUsuarioSesion } from "./session";

export default function PerfilScreen() {
  const usuario = getUsuarioSesion();

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>👤</Text>
        </View>

        <Text style={styles.titulo}>Perfil de usuario</Text>
        <Text style={styles.subtitulo}>Información del acceso actual</Text>

        {usuario ? (
          <View style={styles.infoBox}>
            <Text style={styles.label}>ID</Text>
            <Text style={styles.valor}>{usuario.id}</Text>

            <Text style={styles.label}>Nombre</Text>
            <Text style={styles.valor}>{usuario.nombre}</Text>

            <Text style={styles.label}>Apellido</Text>
            <Text style={styles.valor}>{usuario.apellidos}</Text>

            <Text style={styles.label}>Tipo de acceso</Text>
            <Text style={styles.valor}>Usuario del sistema</Text>
          </View>
        ) : (
          <Text style={styles.mensaje}>
            No hay información de sesión disponible.
          </Text>
        )}

        <TouchableOpacity style={styles.botonAzul} onPress={() => router.back()}>
          <Text style={styles.textoBoton}>Volver al panel</Text>
        </TouchableOpacity>

        <TouchableOpacity
        style={styles.botonRojo}
        onPress={() => {
            cerrarSesion();
            router.replace("/");
        }}
        >
        <Text style={styles.textoBoton}>Cerrar sesión</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  card: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 28,
  },
  logoBox: {
    width: 76,
    height: 76,
    borderRadius: 24,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 18,
  },
  logoTexto: {
    fontSize: 30,
  },
  titulo: {
    fontSize: 30,
    fontWeight: "900",
    color: "#0f172a",
    textAlign: "center",
  },
  subtitulo: {
    color: "#64748b",
    textAlign: "center",
    fontSize: 15,
    marginTop: 6,
    marginBottom: 24,
    fontWeight: "700",
  },
  infoBox: {
    backgroundColor: "#f8fafc",
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  label: {
    color: "#64748b",
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    marginTop: 10,
  },
  valor: {
    color: "#0f172a",
    fontSize: 17,
    fontWeight: "800",
    marginTop: 2,
  },
  mensaje: {
    color: "#475569",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 18,
  },
  botonAzul: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 22,
  },
  botonRojo: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 12,
  },
  textoBoton: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
  },
});