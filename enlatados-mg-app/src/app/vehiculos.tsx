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

type Vehiculo = {
  placa: string;
  marca: string;
  modelo: string;
  color: string;
  anio: number;
  tipoTransmision: string;
};

export default function VehiculosScreen() {
  const [vehiculos, setVehiculos] = useState<Vehiculo[]>([]);
  const [placa, setPlaca] = useState("");
  const [marca, setMarca] = useState("");
  const [modelo, setModelo] = useState("");
  const [color, setColor] = useState("");
  const [anio, setAnio] = useState("");
  const [tipoTransmision, setTipoTransmision] = useState("");
  const [placaBusqueda, setPlacaBusqueda] = useState("");
  const [modoEditar, setModoEditar] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");

  const cargarVehiculos = async () => {
    try {
      setCargando(true);
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/vehiculos`);
      const datos = await respuesta.json();

      setVehiculos(datos);
    } catch (error) {
      setMensaje("No se pudieron cargar los vehículos. Verifique el backend.");
    } finally {
      setCargando(false);
    }
  };

  const limpiarFormulario = () => {
    setPlaca("");
    setMarca("");
    setModelo("");
    setColor("");
    setAnio("");
    setTipoTransmision("");
    setModoEditar(false);
  };

  const guardarVehiculo = async () => {
    if (
      !placa.trim() ||
      !marca.trim() ||
      !modelo.trim() ||
      !color.trim() ||
      !anio.trim() ||
      !tipoTransmision.trim()
    ) {
      setMensaje("Complete todos los campos.");
      return;
    }

    if (Number(anio) <= 0) {
      setMensaje("Ingrese un año válido.");
      return;
    }

    const vehiculo = {
      placa,
      marca,
      modelo,
      color,
      anio: Number(anio),
      tipoTransmision,
    };

    try {
      setMensaje("");

      const url = modoEditar
        ? `${API_URL}/api/vehiculos/${placa}`
        : `${API_URL}/api/vehiculos`;

      const metodo = modoEditar ? "PUT" : "POST";

      const respuesta = await fetch(url, {
        method: metodo,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(vehiculo),
      });

      if (!respuesta.ok) {
        const textoError = await respuesta.text();
        setMensaje(textoError || "No se pudo guardar el vehículo.");
        return;
      }

      setMensaje(
        modoEditar
          ? "Vehículo actualizado correctamente."
          : "Vehículo creado correctamente."
      );

      limpiarFormulario();
      cargarVehiculos();
    } catch (error) {
      setMensaje("Error de conexión al guardar vehículo.");
    }
  };

  const buscarVehiculo = async () => {
    if (!placaBusqueda.trim()) {
      setMensaje("Ingrese una placa para buscar.");
      return;
    }

    try {
      setCargando(true);
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/vehiculos/${placaBusqueda}`);

      if (!respuesta.ok) {
        const textoError = await respuesta.text();
        setVehiculos([]);
        setMensaje(textoError || "No se encontró vehículo con esa placa.");
        return;
      }

      const datos = await respuesta.json();

      setVehiculos([datos]);
      setMensaje("Vehículo encontrado correctamente.");
    } catch (error) {
      setMensaje("Error al buscar vehículo.");
    } finally {
      setCargando(false);
    }
  };

  const editarVehiculo = (vehiculo: Vehiculo) => {
    setPlaca(vehiculo.placa);
    setMarca(vehiculo.marca);
    setModelo(vehiculo.modelo);
    setColor(vehiculo.color);
    setAnio(String(vehiculo.anio));
    setTipoTransmision(vehiculo.tipoTransmision);
    setModoEditar(true);
    setMensaje("Modo edición activado.");
  };

  const eliminarVehiculo = async (placaVehiculo: string) => {
    try {
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/vehiculos/${placaVehiculo}`, {
        method: "DELETE",
      });

      const texto = await respuesta.text();

      if (!respuesta.ok) {
        setMensaje(texto || "No se pudo eliminar el vehículo.");
        return;
      }

      setMensaje(texto || "Vehículo eliminado correctamente.");
      cargarVehiculos();
    } catch (error) {
      setMensaje("Error al eliminar vehículo.");
    }
  };

  useEffect(() => {
    cargarVehiculos();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerTextBox}>
          <Text style={styles.titulo}>Vehículos</Text>
          <Text style={styles.subtitulo}>Cola FIFO de vehículos disponibles</Text>
        </View>

        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>🚗</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitulo}>Estructura utilizada</Text>
        <Text style={styles.infoTexto}>
          Los vehículos se administran mediante una cola FIFO. Desde este módulo
          se puede crear, modificar, eliminar, buscar por placa y mostrar los
          vehículos disponibles para pedidos.
        </Text>
      </View>

      <View style={styles.resumenCard}>
        <View>
          <Text style={styles.resumenNumero}>{vehiculos.length}</Text>
          <Text style={styles.resumenTexto}>Vehículos mostrados</Text>
        </View>

        <TouchableOpacity style={styles.botonMini} onPress={cargarVehiculos}>
          <Text style={styles.botonMiniTexto}>Mostrar todos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>
          {modoEditar ? "Modificar vehículo" : "Crear vehículo"}
        </Text>

        <Text style={styles.label}>Placa</Text>
        <TextInput
          style={[styles.input, modoEditar ? styles.inputBloqueado : null]}
          value={placa}
          onChangeText={setPlaca}
          editable={!modoEditar}
          placeholder="Ejemplo: P004JKL"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Marca</Text>
        <TextInput
          style={styles.input}
          value={marca}
          onChangeText={setMarca}
          placeholder="Ejemplo: Toyota"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Modelo</Text>
        <TextInput
          style={styles.input}
          value={modelo}
          onChangeText={setModelo}
          placeholder="Ejemplo: Hilux"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Color</Text>
        <TextInput
          style={styles.input}
          value={color}
          onChangeText={setColor}
          placeholder="Ejemplo: Blanco"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Año</Text>
        <TextInput
          style={styles.input}
          value={anio}
          onChangeText={setAnio}
          placeholder="Ejemplo: 2022"
          placeholderTextColor="#94a3b8"
          keyboardType="numeric"
        />

        <Text style={styles.label}>Tipo de transmisión</Text>
        <TextInput
          style={styles.input}
          value={tipoTransmision}
          onChangeText={setTipoTransmision}
          placeholder="Ejemplo: Mecánico o Automático"
          placeholderTextColor="#94a3b8"
        />

        <TouchableOpacity style={styles.botonAzul} onPress={guardarVehiculo}>
          <Text style={styles.textoBoton}>
            {modoEditar ? "Guardar cambios" : "Crear vehículo"}
          </Text>
        </TouchableOpacity>

        {modoEditar ? (
          <TouchableOpacity style={styles.botonGris} onPress={limpiarFormulario}>
            <Text style={styles.textoBoton}>Cancelar edición</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>Buscar vehículo por placa</Text>

        <Text style={styles.label}>Placa de búsqueda</Text>
        <TextInput
          style={styles.input}
          value={placaBusqueda}
          onChangeText={setPlacaBusqueda}
          placeholder="Ejemplo: P001ABC"
          placeholderTextColor="#94a3b8"
        />

        <TouchableOpacity style={styles.botonAzul} onPress={buscarVehiculo}>
          <Text style={styles.textoBoton}>Buscar vehículo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonGris} onPress={cargarVehiculos}>
          <Text style={styles.textoBoton}>Mostrar todos</Text>
        </TouchableOpacity>
      </View>

      {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}

      <Text style={styles.seccionTitulo}>Disponibles en cola</Text>

      {cargando ? (
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      ) : vehiculos.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.mensajeVacio}>No hay vehículos para mostrar.</Text>
        </View>
      ) : (
        vehiculos.map((vehiculo, index) => (
          <View key={vehiculo.placa} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>🚗</Text>
              </View>

              <View style={styles.nombreBox}>
                <Text style={styles.nombre}>
                  {vehiculo.marca} {vehiculo.modelo}
                </Text>
                <Text style={styles.posicion}>Posición FIFO #{index + 1}</Text>
              </View>
            </View>

            <View style={styles.detalleBox}>
              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Placa</Text>
                <Text style={styles.detalleValor}>{vehiculo.placa}</Text>
              </View>

              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Color</Text>
                <Text style={styles.detalleValor}>{vehiculo.color}</Text>
              </View>

              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Año</Text>
                <Text style={styles.detalleValor}>{vehiculo.anio}</Text>
              </View>

              <View style={styles.detalleFila}>
                <Text style={styles.detalleLabel}>Transmisión</Text>
                <Text style={styles.detalleValor}>
                  {vehiculo.tipoTransmision}
                </Text>
              </View>
            </View>

            <View style={styles.acciones}>
              <TouchableOpacity
                style={styles.botonEditar}
                onPress={() => editarVehiculo(vehiculo)}
              >
                <Text style={styles.textoBoton}>Modificar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botonEliminar}
                onPress={() => eliminarVehiculo(vehiculo.placa)}
              >
                <Text style={styles.textoBoton}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}

      <TouchableOpacity style={styles.botonActualizar} onPress={cargarVehiculos}>
        <Text style={styles.textoBoton}>Actualizar vehículos</Text>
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
    backgroundColor: "#dc2626",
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
    color: "#dc2626",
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
    backgroundColor: "#fee2e2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: {
    fontSize: 24,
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