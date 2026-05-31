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


type Repartidor = {
  cui: string;
  nombre: string;
  apellidos: string;
  licencia: string;
  telefono: string;
};

export default function RepartidoresScreen() {
  const [repartidores, setRepartidores] = useState<Repartidor[]>([]);
  const [cui, setCui] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [licencia, setLicencia] = useState("");
  const [telefono, setTelefono] = useState("");
  const [cuiBusqueda, setCuiBusqueda] = useState("");
  const [modoEditar, setModoEditar] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");

  const cargarRepartidores = async () => {
    try {
      setCargando(true);
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/repartidores`);
      const datos = await respuesta.json();

      setRepartidores(datos);
    } catch (error) {
      setMensaje("No se pudieron cargar los repartidores. Verifique el backend.");
    } finally {
      setCargando(false);
    }
  };

  const limpiarFormulario = () => {
    setCui("");
    setNombre("");
    setApellidos("");
    setLicencia("");
    setTelefono("");
    setModoEditar(false);
  };

  const guardarRepartidor = async () => {
    if (
      !cui.trim() ||
      !nombre.trim() ||
      !apellidos.trim() ||
      !licencia.trim() ||
      !telefono.trim()
    ) {
      setMensaje("Complete todos los campos.");
      return;
    }

    const repartidor = {
      cui,
      nombre,
      apellidos,
      licencia,
      telefono,
    };

    try {
      setMensaje("");

      const url = modoEditar
        ? `${API_URL}/api/repartidores/${cui}`
        : `${API_URL}/api/repartidores`;

      const metodo = modoEditar ? "PUT" : "POST";

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(repartidor),
      });

      if (!respuesta.ok) {
        const textoError = await respuesta.text();
        setMensaje(textoError || "No se pudo guardar el repartidor.");
        return;
      }

      setMensaje(
        modoEditar
          ? "Repartidor actualizado correctamente."
          : "Repartidor creado correctamente."
      );

      limpiarFormulario();
      cargarRepartidores();
    } catch (error) {
      setMensaje("Error de conexión al guardar repartidor.");
    }
  };

  const buscarRepartidor = async () => {
    if (!cuiBusqueda.trim()) {
      setMensaje("Ingrese un CUI para buscar.");
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/repartidores/${cuiBusqueda}`);

      if (!respuesta.ok) {
        const textoError = await respuesta.text();
        setRepartidores([]);
        setMensaje(textoError || "No se encontró repartidor con ese CUI.");
        return;
      }

      const datos = await respuesta.json();

      setRepartidores([datos]);
      setMensaje("Repartidor encontrado correctamente.");
    } catch (error) {
      setMensaje("Error al buscar repartidor.");
    } finally {
      setCargando(false);
    }
  };

  const editarRepartidor = (repartidor: Repartidor) => {
    setCui(repartidor.cui);
    setNombre(repartidor.nombre);
    setApellidos(repartidor.apellidos);
    setLicencia(repartidor.licencia);
    setTelefono(repartidor.telefono);
    setModoEditar(true);
    setMensaje("Modo edición activado.");
  };

  const eliminarRepartidor = async (cuiRepartidor: string) => {
    try {
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/repartidores/${cuiRepartidor}`, {
        method: "DELETE",
      });

      const texto = await respuesta.text();

      if (!respuesta.ok) {
        setMensaje(texto || "No se pudo eliminar el repartidor.");
        return;
      }

      setMensaje(texto || "Repartidor eliminado correctamente.");
      cargarRepartidores();
    } catch (error) {
      setMensaje("Error al eliminar repartidor.");
    }
  };

  useEffect(() => {
    cargarRepartidores();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerTextBox}>
          <Text style={styles.titulo}>Repartidores</Text>
          <Text style={styles.subtitulo}>Cola FIFO de repartidores disponibles</Text>
        </View>

        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>🧍</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitulo}>Estructura utilizada</Text>
        <Text style={styles.infoTexto}>
          Los repartidores se administran mediante una cola FIFO. Desde este
          módulo se puede crear, modificar, eliminar, buscar por CUI y mostrar los
          repartidores disponibles para pedidos.
        </Text>
      </View>

      <View style={styles.resumenCard}>
        <View>
          <Text style={styles.resumenNumero}>{repartidores.length}</Text>
          <Text style={styles.resumenTexto}>Repartidores mostrados</Text>
        </View>

        <TouchableOpacity style={styles.botonMini} onPress={cargarRepartidores}>
          <Text style={styles.botonMiniTexto}>Mostrar todos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>
          {modoEditar ? "Modificar repartidor" : "Crear repartidor"}
        </Text>

        <Text style={styles.label}>CUI</Text>
        <TextInput
          style={[styles.input, modoEditar ? styles.inputBloqueado : null]}
          value={cui}
          onChangeText={setCui}
          editable={!modoEditar}
          placeholder="Ejemplo: 1004"
          placeholderTextColor="#94a3b8"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Nombre</Text>
        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Ejemplo: Miguel"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Apellido</Text>
        <TextInput
          style={styles.input}
          value={apellidos}
          onChangeText={setApellidos}
          placeholder="Ejemplo: Cárdenas"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Licencia</Text>
        <TextInput
          style={styles.input}
          value={licencia}
          onChangeText={setLicencia}
          placeholder="Ejemplo: B"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Teléfono</Text>
        <TextInput
          style={styles.input}
          value={telefono}
          onChangeText={setTelefono}
          placeholder="Ejemplo: 55551234"
          placeholderTextColor="#94a3b8"
          keyboardType="phone-pad"
        />

        <TouchableOpacity style={styles.botonAzul} onPress={guardarRepartidor}>
          <Text style={styles.textoBoton}>
            {modoEditar ? "Guardar cambios" : "Crear repartidor"}
          </Text>
        </TouchableOpacity>

        {modoEditar ? (
          <TouchableOpacity style={styles.botonGris} onPress={limpiarFormulario}>
            <Text style={styles.textoBoton}>Cancelar edición</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>Buscar repartidor por CUI</Text>

        <Text style={styles.label}>CUI de búsqueda</Text>
        <TextInput
          style={styles.input}
          value={cuiBusqueda}
          onChangeText={setCuiBusqueda}
          placeholder="Ejemplo: 1001"
          placeholderTextColor="#94a3b8"
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.botonAzul} onPress={buscarRepartidor}>
          <Text style={styles.textoBoton}>Buscar repartidor</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonGris} onPress={cargarRepartidores}>
          <Text style={styles.textoBoton}>Mostrar todos</Text>
        </TouchableOpacity>
      </View>

      {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}

      <Text style={styles.seccionTitulo}>Disponibles en cola</Text>

      {cargando ? (
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      ) : repartidores.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.mensajeVacio}>No hay repartidores para mostrar.</Text>
        </View>
      ) : (
        repartidores.map((repartidor, index) => (
          <View key={repartidor.cui} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>
                  {repartidor.nombre.charAt(0).toUpperCase()}
                </Text>
              </View>

              <View style={styles.nombreBox}>
                <Text style={styles.nombre}>
                  {repartidor.nombre} {repartidor.apellidos}
                </Text>
                <Text style={styles.posicion}>Posición FIFO #{index + 1}</Text>
              </View>
            </View>

            <View style={styles.detalleBox}>
              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>CUI</Text>
                <Text style={styles.detalleValor}>{repartidor.cui}</Text>
              </View>

              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Licencia</Text>
                <Text style={styles.detalleValor}>{repartidor.licencia}</Text>
              </View>

              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Teléfono</Text>
                <Text style={styles.detalleValor}>{repartidor.telefono}</Text>
              </View>
            </View>

            <View style={styles.acciones}>
              <TouchableOpacity
                style={styles.botonEditar}
                onPress={() => editarRepartidor(repartidor)}
              >
                <Text style={styles.textoBoton}>Modificar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botonEliminar}
                onPress={() => eliminarRepartidor(repartidor.cui)}
              >
                <Text style={styles.textoBoton}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <TouchableOpacity style={styles.botonActualizar} onPress={cargarRepartidores}>
        <Text style={styles.textoBoton}>Actualizar repartidores</Text>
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
    backgroundColor: "#0891b2",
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
    color: "#0891b2",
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
    marginBottom: 18,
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
  actionCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 20,
    marginBottom: 24,
  },
  actionTitulo: {
    color: "#1e293b",
    fontSize: 20,
    fontWeight: "900",
    textAlign: "center",
    marginBottom: 8,
  },
  actionTexto: {
    color: "#64748b",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 16,
    fontWeight: "700",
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
    color: "#60a5fa",
    textAlign: "center",
    fontWeight: "900",
    marginBottom: 16,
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
    backgroundColor: "#cffafe",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: {
    color: "#0891b2",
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