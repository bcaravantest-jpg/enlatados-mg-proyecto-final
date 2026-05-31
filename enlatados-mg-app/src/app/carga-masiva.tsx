import { router } from "expo-router";
import { useState } from "react";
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


type TipoCarga = {
  titulo: string;
  descripcion: string;
  icono: string;
  color: string;
  endpoint: string;
};

const cargasCsv: TipoCarga[] = [
  {
    titulo: "Usuarios",
    descripcion: "Cargar usuarios desde archivo CSV",
    icono: "👤",
    color: "#2563eb",
    endpoint: "/api/carga/usuarios",
  },
  {
    titulo: "Clientes",
    descripcion: "Cargar clientes al árbol AVL",
    icono: "🌳",
    color: "#16a34a",
    endpoint: "/api/carga/clientes",
  },
  {
    titulo: "Repartidores",
    descripcion: "Cargar repartidores a la cola FIFO",
    icono: "🧍",
    color: "#0891b2",
    endpoint: "/api/carga/repartidores",
  },
  {
    titulo: "Vehículos",
    descripcion: "Cargar vehículos a la cola FIFO",
    icono: "🚗",
    color: "#dc2626",
    endpoint: "/api/carga/vehiculos",
  },
];

export default function CargaMasivaScreen() {
  const [cantidadCajas, setCantidadCajas] = useState("5");
  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  const seleccionarArchivoCsv = (carga: TipoCarga) => {
    if (typeof document === "undefined") {
      setMensaje("La carga de archivos CSV se probará desde navegador web.");
      return;
    }

    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv";

    input.onchange = async (event: any) => {
      const archivo = event.target.files?.[0];

      if (!archivo) {
        setMensaje("No se seleccionó ningún archivo.");
        return;
      }

      const formData = new FormData();
      formData.append("archivo", archivo);

      try {
        setCargando(true);
        setMensaje(`Cargando archivo de ${carga.titulo}...`);

        const respuesta = await fetch(`${API_URL}${carga.endpoint}`, {
          method: "POST",
          body: formData,
        });

        const texto = await respuesta.text();

        if (!respuesta.ok) {
          setMensaje(texto || `No se pudo cargar ${carga.titulo}.`);
          return;
        }

        setMensaje(texto || `${carga.titulo} cargados correctamente.`);
      } catch (error) {
        setMensaje("Error de conexión. Verifique que el backend esté encendido.");
      } finally {
        setCargando(false);
      }
    };

    input.click();
  };

  const cargarAlmacen = async () => {
    if (!cantidadCajas.trim() || Number(cantidadCajas) <= 0) {
      setMensaje("Ingrese una cantidad válida de cajas.");
      return;
    }

    try {
      setCargando(true);
      setMensaje("Cargando cajas al almacén...");

      const respuesta = await fetch(
        `${API_URL}/api/almacen/cargar/${cantidadCajas}`,
        {
          method: "POST",
        }
      );

      if (!respuesta.ok) {
        setMensaje("No se pudo cargar el almacén.");
        return;
      }

      setMensaje(`${cantidadCajas} cajas cargadas correctamente al almacén.`);
      setCantidadCajas("");
    } catch (error) {
      setMensaje("Error de conexión al cargar almacén.");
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
          <Text style={styles.titulo}>Carga Masiva</Text>
          <Text style={styles.subtitulo}>
            Importación de datos desde archivos CSV
          </Text>
        </View>

        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>📤</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitulo}>Carga de información inicial</Text>
        <Text style={styles.infoTexto}>
          Desde este módulo se cargan usuarios, clientes, repartidores y vehículos
          mediante archivos CSV. También se puede cargar el almacén indicando la
          cantidad de cajas iniciales.
        </Text>
      </View>

      <Text style={styles.seccionTitulo}>Archivos CSV</Text>

      {cargasCsv.map((carga) => (
        <TouchableOpacity
          key={carga.titulo}
          style={styles.cardCarga}
          onPress={() => seleccionarArchivoCsv(carga)}
        >
          <View style={[styles.iconBox, { backgroundColor: carga.color }]}>
            <Text style={styles.iconText}>{carga.icono}</Text>
          </View>

          <View style={styles.cardInfo}>
            <Text style={styles.cardTitulo}>{carga.titulo}</Text>
            <Text style={styles.cardDescripcion}>{carga.descripcion}</Text>
          </View>

          <Text style={styles.flecha}>›</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.seccionTitulo}>Carga de almacén</Text>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>Cargar cajas</Text>

        <Text style={styles.label}>Cantidad de cajas</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={cantidadCajas}
          onChangeText={setCantidadCajas}
          placeholder="Ejemplo: 10"
          placeholderTextColor="#94a3b8"
        />

        <TouchableOpacity style={styles.botonAzul} onPress={cargarAlmacen}>
          <Text style={styles.textoBoton}>Cargar almacén</Text>
        </TouchableOpacity>
      </View>

      {cargando ? (
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      ) : null}

      {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}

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
    marginTop: 10,
    marginBottom: 14,
  },
  cardCarga: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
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
  cardInfo: {
    flex: 1,
  },
  cardTitulo: {
    color: "#1e293b",
    fontSize: 18,
    fontWeight: "900",
  },
  cardDescripcion: {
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
  botonAzul: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 8,
  },
  loader: {
    marginVertical: 20,
  },
  mensaje: {
    color: "#60a5fa",
    textAlign: "center",
    fontWeight: "900",
    marginVertical: 14,
  },
  botonVolver: {
    backgroundColor: "#ef4444",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 16,
  },
  textoBoton: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
  },
});