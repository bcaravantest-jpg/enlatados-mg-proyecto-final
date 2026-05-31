import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { API_URL } from "./config";


type Reporte = {
  titulo: string;
  descripcion: string;
  icono: string;
  color: string;
  generar: string;
  imagen: string;
};

const reportes: Reporte[] = [
  {
    titulo: "Usuarios",
    descripcion: "Lista enlazada de usuarios registrados",
    icono: "👤",
    color: "#2563eb",
    generar: "/api/reportes/usuarios",
    imagen: "/api/reportes/ver/usuarios",
  },
  {
    titulo: "Almacén",
    descripcion: "Pila LIFO de cajas disponibles",
    icono: "📦",
    color: "#f97316",
    generar: "/api/reportes/almacen",
    imagen: "/api/reportes/ver/almacen",
  },
  {
    titulo: "Clientes",
    descripcion: "Árbol AVL de clientes ordenados por CUI",
    icono: "🌳",
    color: "#16a34a",
    generar: "/api/reportes/clientes",
    imagen: "/api/reportes/ver/clientes_avl",
  },
  {
    titulo: "Repartidores",
    descripcion: "Cola FIFO de repartidores disponibles",
    icono: "🧍",
    color: "#0891b2",
    generar: "/api/reportes/repartidores",
    imagen: "/api/reportes/ver/repartidores",
  },
  {
    titulo: "Vehículos",
    descripcion: "Cola FIFO de vehículos disponibles",
    icono: "🚗",
    color: "#dc2626",
    generar: "/api/reportes/vehiculos",
    imagen: "/api/reportes/ver/vehiculos",
  },
  {
    titulo: "Pedidos",
    descripcion: "Lista enlazada de pedidos registrados",
    icono: "📝",
    color: "#9333ea",
    generar: "/api/reportes/pedidos",
    imagen: "/api/reportes/ver/pedidos",
  },
];

export default function ReportesScreen() {
  const [reporteSeleccionado, setReporteSeleccionado] =
    useState<Reporte | null>(null);
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);
  const [versionImagen, setVersionImagen] = useState(Date.now());

  const generarReporte = async (reporte: Reporte) => {
    try {
      setCargando(true);
      setMensaje(`Generando reporte de ${reporte.titulo}...`);

      const respuesta = await fetch(`${API_URL}${reporte.generar}`);
      const texto = await respuesta.text();

      if (!respuesta.ok) {
        setMensaje(texto || "No se pudo generar el reporte.");
        return;
      }

      setReporteSeleccionado(reporte);
      setVersionImagen(Date.now());
      setMensaje(`Reporte generado correctamente: ${reporte.titulo}`);
    } catch (error) {
      setMensaje(
        "Error al generar el reporte. Verifique que el backend esté encendido."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerTextBox}>
          <Text style={styles.titulo}>Reportes</Text>
          <Text style={styles.subtitulo}>
            Visualización gráfica de estructuras
          </Text>
        </View>

        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>📊</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitulo}>Reportes Graphviz</Text>
        <Text style={styles.infoTexto}>
          Cada opción genera una imagen desde el backend para representar
          visualmente las estructuras de datos utilizadas en el sistema.
        </Text>
      </View>

      <Text style={styles.seccionTitulo}>Seleccione un reporte</Text>

      <View style={styles.listaReportes}>
        {reportes.map((reporte) => (
          <TouchableOpacity
            key={reporte.titulo}
            style={styles.reporteCard}
            onPress={() => generarReporte(reporte)}
          >
            <View
              style={[
                styles.iconBox,
                {
                  backgroundColor: reporte.color,
                },
              ]}
            >
              <Text style={styles.iconText}>{reporte.icono}</Text>
            </View>

            <View style={styles.reporteInfo}>
              <Text style={styles.reporteTitulo}>{reporte.titulo}</Text>
              <Text style={styles.reporteDescripcion}>
                {reporte.descripcion}
              </Text>
            </View>

            <Text style={styles.flecha}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}

      {cargando ? (
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      ) : null}

      {reporteSeleccionado ? (
        <View style={styles.previewCard}>
          <View style={styles.previewHeader}>
            <View
              style={[
                styles.previewIcon,
                {
                  backgroundColor: reporteSeleccionado.color,
                },
              ]}
            >
              <Text style={styles.previewIconText}>
                {reporteSeleccionado.icono}
              </Text>
            </View>

            <View>
              <Text style={styles.previewTitulo}>
                {reporteSeleccionado.titulo}
              </Text>
              <Text style={styles.previewSubtitulo}>
                {reporteSeleccionado.descripcion}
              </Text>
            </View>
          </View>

          <View style={styles.imagenContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator>
              <Image
                source={{
                  uri: `${API_URL}${reporteSeleccionado.imagen}?v=${versionImagen}`,
                }}
                style={styles.imagen}
                resizeMode="contain"
              />
            </ScrollView>
          </View>
        </View>
      ) : (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>🖼️</Text>
          <Text style={styles.mensajeVacio}>
            Seleccione un reporte para generarlo y visualizarlo.
          </Text>
        </View>
      )}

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
    marginBottom: 20,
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
  seccionTitulo: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 14,
  },
  listaReportes: {
    gap: 12,
    marginBottom: 20,
  },
  reporteCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  iconBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  iconText: {
    fontSize: 24,
  },
  reporteInfo: {
    flex: 1,
  },
  reporteTitulo: {
    color: "#1e293b",
    fontSize: 18,
    fontWeight: "900",
  },
  reporteDescripcion: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "700",
    marginTop: 3,
  },
  flecha: {
    color: "#2563eb",
    fontSize: 32,
    fontWeight: "900",
  },
  mensaje: {
    color: "#60a5fa",
    textAlign: "center",
    fontWeight: "900",
    marginBottom: 18,
  },
  loader: {
    marginVertical: 20,
  },
  emptyCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginTop: 8,
  },
  emptyIcon: {
    fontSize: 38,
    marginBottom: 10,
  },
  mensajeVacio: {
    color: "#475569",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
  },
  previewCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    marginTop: 10,
  },
  previewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },
  previewIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  previewIconText: {
    fontSize: 24,
  },
  previewTitulo: {
    fontSize: 20,
    fontWeight: "900",
    color: "#1e293b",
  },
  previewSubtitulo: {
    fontSize: 13,
    fontWeight: "700",
    color: "#64748b",
    marginTop: 3,
  },
  imagenContainer: {
    backgroundColor: "#f8fafc",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 10,
  },
  imagen: {
    width: 1100,
    height: 320,
    backgroundColor: "#ffffff",
  },
  botonVolver: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 24,
  },
  textoBoton: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
  },
});