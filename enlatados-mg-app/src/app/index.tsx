import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API_URL } from "./config";
import { setUsuarioSesion } from "./session";


export default function LoginScreen() {
  const [id, setId] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [cargando, setCargando] = useState(false);

  const iniciarSesion = async () => {
    if (!id.trim() || !contrasena.trim()) {
      setMensaje("Ingrese su ID y contraseña.");
      Alert.alert("Campos requeridos", "Ingrese su ID y contraseña.");
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: Number(id),
          contrasena: contrasena,
        }),
      });

      const datos = await respuesta.json();

    if (datos.autenticado) {
      setUsuarioSesion(datos.usuario);

      setMensaje(`Bienvenido, ${datos.usuario.nombre}. Redirigiendo...`);

      setTimeout(() => {
        router.replace("/dashboard");
      }, 800);
    } else {
        setMensaje(datos.mensaje || "Credenciales incorrectas.");
      }
    } catch (error) {
      setMensaje(
        "No se pudo conectar con el backend. Verifique que Spring Boot esté encendido."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.decoracionUno} />
      <View style={styles.decoracionDos} />

      <View style={styles.card}>
        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>MG</Text>
        </View>

        <Text style={styles.titulo}>Enlatados MG</Text>
        <Text style={styles.subtitulo}>Sistema de gestión logística</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoTexto}>
            Acceso administrativo para controlar clientes, pedidos, almacén,
            repartidores, vehículos y reportes.
          </Text>
        </View>

        <Text style={styles.label}>ID de usuario</Text>
        <TextInput
          style={styles.input}
          placeholder="Ejemplo: 1"
          placeholderTextColor="#94a3b8"
          keyboardType="numeric"
          value={id}
          onChangeText={setId}
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="Ingrese su contraseña"
          placeholderTextColor="#94a3b8"
          secureTextEntry
          value={contrasena}
          onChangeText={setContrasena}
        />

        <TouchableOpacity
          style={[styles.boton, cargando && styles.botonDisabled]}
          onPress={iniciarSesion}
          disabled={cargando}
        >
          {cargando ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.textoBoton}>Iniciar sesión</Text>
          )}
        </TouchableOpacity>

        {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}

        <Text style={styles.nota}>Backend conectado con Spring Boot API</Text>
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
    overflow: "hidden",
  },
  decoracionUno: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: "#2563eb",
    top: -80,
    right: -80,
    opacity: 0.35,
  },
  decoracionDos: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: "#16a34a",
    bottom: -70,
    left: -70,
    opacity: 0.25,
  },
  card: {
    width: "100%",
    maxWidth: 430,
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 28,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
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
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "900",
  },
  titulo: {
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
    color: "#0f172a",
    marginBottom: 6,
  },
  subtitulo: {
    fontSize: 16,
    textAlign: "center",
    color: "#64748b",
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: "#eff6ff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  infoTexto: {
    color: "#1e3a8a",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    fontWeight: "600",
  },
  label: {
    fontSize: 14,
    fontWeight: "800",
    color: "#334155",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 16,
    padding: 15,
    fontSize: 16,
    marginBottom: 18,
    color: "#0f172a",
  },
  boton: {
    backgroundColor: "#2563eb",
    borderRadius: 18,
    padding: 17,
    alignItems: "center",
    marginTop: 8,
  },
  botonDisabled: {
    opacity: 0.75,
  },
  textoBoton: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
  },
  mensaje: {
    marginTop: 16,
    textAlign: "center",
    color: "#2563eb",
    fontSize: 14,
    fontWeight: "800",
  },
  nota: {
    marginTop: 20,
    textAlign: "center",
    color: "#64748b",
    fontSize: 13,
    fontWeight: "600",
  },
});