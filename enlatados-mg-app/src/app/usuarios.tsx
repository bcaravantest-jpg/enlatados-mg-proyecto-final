import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { API_URL } from "./config";

type Usuario = {
  id: number;
  nombre: string;
  apellidos: string;
  contrasena: string;
};

export default function UsuariosScreen() {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [id, setId] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [modoEditar, setModoEditar] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");

  const cargarUsuarios = async () => {
    try {
      setCargando(true);
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/usuarios`);
      const datos = await respuesta.json();

      setUsuarios(datos);
    } catch (error) {
      setMensaje("No se pudieron cargar los usuarios. Verifique el backend.");
    } finally {
      setCargando(false);
    }
  };

  const limpiarFormulario = () => {
    setId("");
    setNombre("");
    setApellidos("");
    setContrasena("");
    setModoEditar(false);
  };

  const guardarUsuario = async () => {
    if (!id.trim() || !nombre.trim() || !apellidos.trim() || !contrasena.trim()) {
      setMensaje("Complete todos los campos.");
      return;
    }

    const usuario = {
      id: Number(id),
      nombre,
      apellidos,
      contrasena,
    };

    try {
      setMensaje("");

      const url = modoEditar
        ? `${API_URL}/api/usuarios/${id}`
        : `${API_URL}/api/usuarios`;

      const metodo = modoEditar ? "PUT" : "POST";

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(usuario),
      });

        if (!respuesta.ok) {
        const textoError = await respuesta.text();
        setMensaje(textoError || "No se pudo guardar el usuario.");
        return;
        }

      setMensaje(
        modoEditar
          ? "Usuario actualizado correctamente."
          : "Usuario creado correctamente."
      );

      limpiarFormulario();
      cargarUsuarios();
    } catch (error) {
      setMensaje("Error de conexión al guardar usuario.");
    }
  };

  const editarUsuario = (usuario: Usuario) => {
    setId(String(usuario.id));
    setNombre(usuario.nombre);
    setApellidos(usuario.apellidos);
    setContrasena(usuario.contrasena);
    setModoEditar(true);
    setMensaje("Modo edición activado.");
  };

  const eliminarUsuario = async (idUsuario: number) => {
    try {
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/usuarios/${idUsuario}`, {
        method: "DELETE",
      });

      const texto = await respuesta.text();

      if (!respuesta.ok) {
        setMensaje("No se pudo eliminar el usuario.");
        return;
      }

      setMensaje(texto || "Usuario eliminado correctamente.");
      cargarUsuarios();
    } catch (error) {
      setMensaje("Error al eliminar usuario.");
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerTextBox}>
          <Text style={styles.titulo}>Usuarios</Text>
          <Text style={styles.subtitulo}>
            Administración de accesos al sistema
          </Text>
        </View>

        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>👤</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitulo}>Estructura utilizada</Text>
        <Text style={styles.infoTexto}>
          Los usuarios se almacenan en una lista enlazada. Desde este módulo se
          pueden crear, modificar, eliminar y mostrar los accesos del sistema.
        </Text>
      </View>

      <View style={styles.resumenCard}>
        <View>
          <Text style={styles.resumenNumero}>{usuarios.length}</Text>
          <Text style={styles.resumenTexto}>Usuarios registrados</Text>
        </View>

        <TouchableOpacity style={styles.botonMini} onPress={cargarUsuarios}>
          <Text style={styles.botonMiniTexto}>Actualizar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>
          {modoEditar ? "Modificar usuario" : "Crear usuario"}
        </Text>

        <Text style={styles.label}>ID de usuario</Text>
        <TextInput
          style={[styles.input, modoEditar ? styles.inputBloqueado : null]}
          keyboardType="numeric"
          value={id}
          onChangeText={setId}
          editable={!modoEditar}
          placeholder="Ejemplo: 3"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Ejemplo: Carlos"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Apellido</Text>
        <TextInput
          style={styles.input}
          value={apellidos}
          onChangeText={setApellidos}
          placeholder="Ejemplo: Ramírez"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          value={contrasena}
          onChangeText={setContrasena}
          placeholder="Ejemplo: clave123"
          placeholderTextColor="#94a3b8"
        />

        <TouchableOpacity style={styles.botonAzul} onPress={guardarUsuario}>
          <Text style={styles.textoBoton}>
            {modoEditar ? "Guardar cambios" : "Crear usuario"}
          </Text>
        </TouchableOpacity>

        {modoEditar ? (
          <TouchableOpacity style={styles.botonGris} onPress={limpiarFormulario}>
            <Text style={styles.textoBoton}>Cancelar edición</Text>
          </TouchableOpacity>
        ) : null}

        {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}
      </View>

      <Text style={styles.seccionTitulo}>Usuarios con acceso</Text>

      {cargando ? (
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      ) : usuarios.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.mensajeVacio}>No hay usuarios registrados.</Text>
        </View>
      ) : (
        usuarios.map((usuario, index) => (
          <View key={usuario.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {usuario.nombre.charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={styles.nombreBox}>
                <Text style={styles.nombre}>
                  {usuario.nombre} {usuario.apellidos}
                </Text>
                <Text style={styles.posicion}>
                  Lista enlazada - Nodo #{index + 1}
                </Text>
              </View>
            </View>

            <View style={styles.detalleBox}>
              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>ID</Text>
                <Text style={styles.detalleValor}>{usuario.id}</Text>
              </View>

              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Nombre</Text>
                <Text style={styles.detalleValor}>{usuario.nombre}</Text>
              </View>

              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Apellido</Text>
                <Text style={styles.detalleValor}>{usuario.apellidos}</Text>
              </View>

              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Contraseña</Text>
                <Text style={styles.detalleValor}>{usuario.contrasena}</Text>
              </View>
            </View>

            <View style={styles.acciones}>
              <TouchableOpacity
                style={styles.botonEditar}
                onPress={() => editarUsuario(usuario)}
              >
                <Text style={styles.textoBoton}>Modificar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botonEliminar}
                onPress={() => eliminarUsuario(usuario.id)}
              >
                <Text style={styles.textoBoton}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <TouchableOpacity style={styles.botonActualizar} onPress={cargarUsuarios}>
        <Text style={styles.textoBoton}>Actualizar usuarios</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.botonVolver} onPress={() => router.back()}>
        <Text style={styles.textoBoton}>Volver al panel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  content: {
    padding: 22,
    paddingBottom: 40,
  },
  header: {
    marginTop: 20,
    marginBottom: 22,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    width: 46,
    height: 46,
    borderRadius: 16,
    backgroundColor: "#1e293b",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#334155",
  },
  backText: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "900",
    marginTop: -4,
  },
  headerTextBox: {
    flex: 1,
    marginLeft: 14,
  },
  titulo: {
    fontSize: 32,
    fontWeight: "900",
    color: "#ffffff",
  },
  subtitulo: {
    color: "#cbd5e1",
    fontSize: 14,
    marginTop: 4,
  },
  logoBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
  },
  logoTexto: {
    fontSize: 25,
  },
  infoCard: {
    backgroundColor: "#1e293b",
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 16,
  },
  infoTitulo: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 6,
  },
  infoTexto: {
    color: "#cbd5e1",
    fontSize: 14,
    lineHeight: 21,
  },
  resumenCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  resumenNumero: {
    color: "#2563eb",
    fontSize: 34,
    fontWeight: "900",
  },
  resumenTexto: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "800",
  },
  botonMini: {
    backgroundColor: "#2563eb",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 14,
  },
  botonMiniTexto: {
    color: "#ffffff",
    fontWeight: "900",
    fontSize: 13,
  },
  formCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 24,
  },
  formTitulo: {
    fontSize: 22,
    fontWeight: "900",
    color: "#1e293b",
    marginBottom: 18,
    textAlign: "center",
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
    marginBottom: 14,
    color: "#0f172a",
  },
  inputBloqueado: {
    backgroundColor: "#e2e8f0",
    color: "#64748b",
  },
  botonAzul: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 8,
  },
  botonGris: {
    backgroundColor: "#64748b",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 12,
  },
  mensaje: {
    marginTop: 14,
    color: "#2563eb",
    textAlign: "center",
    fontWeight: "900",
  },
  seccionTitulo: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 14,
  },
  loader: {
    marginVertical: 40,
  },
  emptyCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
  },
  emptyIcon: {
    fontSize: 36,
    marginBottom: 10,
  },
  mensajeVacio: {
    color: "#475569",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
  },
  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#dbeafe",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: {
    color: "#2563eb",
    fontSize: 22,
    fontWeight: "900",
  },
  nombreBox: {
    flex: 1,
  },
  nombre: {
    fontSize: 20,
    fontWeight: "900",
    color: "#1e293b",
  },
  posicion: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 3,
  },
  detalleBox: {
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  detalleFila: {
    marginBottom: 10,
  },
  detalleLabel: {
    color: "#64748b",
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    marginBottom: 2,
  },
  detalleValor: {
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "700",
  },
  acciones: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  botonEditar: {
    flex: 1,
    backgroundColor: "#f97316",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  botonEliminar: {
    flex: 1,
    backgroundColor: "#ef4444",
    padding: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  botonActualizar: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 18,
  },
  botonVolver: {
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