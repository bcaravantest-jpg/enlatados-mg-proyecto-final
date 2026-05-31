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

type Caja = {
  correlativo: number;
  fechaIngreso: string;
};

export default function AlmacenScreen() {
  const [cajas, setCajas] = useState<Caja[]>([]);
  const [cantidad, setCantidad] = useState("5");
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");

  const cargarAlmacen = async () => {
    try {
      setCargando(true);
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/almacen`);
      const datos = await respuesta.json();

      setCajas(datos);
    } catch (error) {
      setMensaje("No se pudo cargar el almacén. Verifique el backend.");
    } finally {
      setCargando(false);
    }
  };

  const cargarCajas = async () => {
    if (!cantidad.trim() || Number(cantidad) <= 0) {
      setMensaje("Ingrese una cantidad válida.");
      return;
    }

    try {
      setMensaje("");

      const respuesta = await fetch(
        `${API_URL}/api/almacen/cargar/${Number(cantidad)}`,
        {
          method: "POST",
        }
      );

      if (!respuesta.ok) {
        setMensaje("No se pudieron cargar las cajas.");
        return;
      }

      setMensaje(`Se cargaron ${cantidad} cajas al almacén.`);
      cargarAlmacen();
    } catch (error) {
      setMensaje("No se pudieron cargar las cajas.");
    }
  };

  const extraerCaja = async () => {
    try {
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/almacen/pop`, {
        method: "DELETE",
      });

      const datos = await respuesta.json();

      if (datos?.correlativo) {
        setMensaje(`Caja extraída correctamente: #${datos.correlativo}`);
      } else {
        setMensaje("No hay cajas disponibles para extraer.");
      }

      cargarAlmacen();
    } catch (error) {
      setMensaje("No se pudo extraer la caja.");
    }
  };

  const formatearFecha = (fecha: string) => {
  if (!fecha) return "Fecha no disponible";

  const fechaConvertida = new Date(fecha);

  if (isNaN(fechaConvertida.getTime())) {
    return fecha;
  }

  return fechaConvertida.toLocaleString("es-GT", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
};

  useEffect(() => {
    cargarAlmacen();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerTextBox}>
          <Text style={styles.titulo}>Almacén</Text>
          <Text style={styles.subtitulo}>Pila de cajas con comportamiento LIFO</Text>
        </View>

        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>📦</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitulo}>Estructura utilizada</Text>
        <Text style={styles.infoTexto}>
          El almacén utiliza una pila LIFO. Esto significa que la última caja en
          ingresar será la primera en salir al momento de extraer.
        </Text>
      </View>

      <View style={styles.resumenCard}>
        <View>
          <Text style={styles.resumenNumero}>{cajas.length}</Text>
          <Text style={styles.resumenTexto}>Cajas disponibles</Text>
        </View>

        <TouchableOpacity style={styles.botonMini} onPress={cargarAlmacen}>
          <Text style={styles.botonMiniTexto}>Actualizar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>Gestión de cajas</Text>

        <Text style={styles.label}>Cantidad de cajas a cargar</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={cantidad}
          onChangeText={setCantidad}
          placeholder="Ejemplo: 5"
          placeholderTextColor="#94a3b8"
        />

        <TouchableOpacity style={styles.botonAzul} onPress={cargarCajas}>
          <Text style={styles.textoBoton}>Cargar cajas</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonNaranja} onPress={extraerCaja}>
          <Text style={styles.textoBoton}>Extraer última caja</Text>
        </TouchableOpacity>

        {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}
      </View>

      <Text style={styles.seccionTitulo}>Cajas actuales</Text>

      {cargando ? (
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      ) : cajas.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.mensajeVacio}>No hay cajas en almacén.</Text>
        </View>
      ) : (
        cajas.map((caja, index) => (
          <View key={`${caja.correlativo}-${caja.fechaIngreso}`} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>#{caja.correlativo}</Text>
              </View>

              <View style={styles.nombreBox}>
                <Text style={styles.nombre}>Caja #{caja.correlativo}</Text>
                <Text style={styles.posicion}>
                  Posición en pila LIFO #{index + 1}
                </Text>
              </View>
            </View>

            <View style={styles.detalleBox}>
              <Text style={styles.detalleLabel}>Fecha de ingreso</Text>
                <Text style={styles.detalleValor}>
    {formatearFecha(caja.fechaIngreso)}
  </Text>
            </View>
          </View>
        ))
      )}

      <TouchableOpacity style={styles.botonActualizar} onPress={cargarAlmacen}>
        <Text style={styles.textoBoton}>Actualizar almacén</Text>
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
    backgroundColor: "#f97316",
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
    color: "#f97316",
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
    color: "#1e293b",
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 16,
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
  botonAzul: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 8,
  },
  botonNaranja: {
    backgroundColor: "#f97316",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 10,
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
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#ffedd5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: {
    color: "#f97316",
    fontSize: 16,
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
  detalleLabel: {
    color: "#64748b",
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  detalleValor: {
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "700",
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