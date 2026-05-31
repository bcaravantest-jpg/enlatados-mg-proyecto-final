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


const formatearFecha = (fecha: string) => {
  if (!fecha) return "No disponible";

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
  });
};

type Pedido = {
  numeroPedido: number;
  departamentoOrigen: string;
  departamentoDestino: string;
  fechaHoraInicio: string;
  cliente: {
    cui: string;
    nombre: string;
    apellidos: string;
    telefono: string;
    direccion: string;
  };
  repartidor: {
    cui: string;
    nombre: string;
    apellidos: string;
    licencia: string;
    telefono: string;
  };
  vehiculo: {
    placa: string;
    marca: string;
    modelo: string;
    color: string;
    anio: number;
    tipoTransmision: string;
  };
  cajas: {
    correlativo: number;
    fechaIngreso: string;
  }[];
  numeroCajas: number;
  estado: string;
};

export default function PedidosScreen() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [departamentoOrigen, setDepartamentoOrigen] = useState("Guatemala");
  const [departamentoDestino, setDepartamentoDestino] =
    useState("Quetzaltenango");
  const [cuiCliente, setCuiCliente] = useState("100");
  const [cantidadCajas, setCantidadCajas] = useState("2");
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState("");

  const cargarPedidos = async () => {
    try {
      setCargando(true);
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/pedidos`);
      const datos = await respuesta.json();

      setPedidos(datos);
    } catch (error) {
      setMensaje("No se pudieron cargar los pedidos. Verifique el backend.");
    } finally {
      setCargando(false);
    }
  };

  const crearPedido = async () => {
    if (
      !departamentoOrigen.trim() ||
      !departamentoDestino.trim() ||
      !cuiCliente.trim() ||
      !cantidadCajas.trim()
    ) {
      setMensaje("Complete todos los campos antes de crear el pedido.");
      return;
    }

    if (Number(cantidadCajas) <= 0) {
      setMensaje("La cantidad de cajas debe ser mayor a cero.");
      return;
    }

    try {
      setMensaje("");

      const respuesta = await fetch(`${API_URL}/api/pedidos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          departamentoOrigen,
          departamentoDestino,
          cuiCliente,
          cantidadCajas: Number(cantidadCajas),
        }),
      });

      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setMensaje(datos.mensaje || "No se pudo crear el pedido.");
        return;
      }

      setMensaje(`Pedido creado correctamente: #${datos.numeroPedido}`);
      cargarPedidos();
    } catch (error) {
      setMensaje("Error de conexión al crear pedido.");
    }
  };

  const completarPedido = async (numeroPedido: number) => {
    try {
      setMensaje("");

      const respuesta = await fetch(
        `${API_URL}/api/pedidos/${numeroPedido}/completar`,
        {
          method: "PUT",
        }
      );

      const textoRespuesta = await respuesta.text();

      if (!respuesta.ok) {
        setMensaje(textoRespuesta || "No se pudo completar el pedido.");
        return;
      }

      setMensaje(`Pedido #${numeroPedido} completado correctamente.`);
      cargarPedidos();
    } catch (error) {
      setMensaje("Error al completar pedido.");
    }
  };

  useEffect(() => {
    cargarPedidos();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <View style={styles.headerTextBox}>
          <Text style={styles.titulo}>Pedidos</Text>
          <Text style={styles.subtitulo}>
            Creación y seguimiento de pedidos
          </Text>
        </View>

        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>📝</Text>
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitulo}>Proceso del pedido</Text>
        <Text style={styles.infoTexto}>
          Cada pedido valida el cliente por CUI, utiliza cajas del almacén y puede
          completarse para actualizar su estado dentro de la lista enlazada.
        </Text>
      </View>

      <View style={styles.resumenCard}>
        <View>
          <Text style={styles.resumenNumero}>{pedidos.length}</Text>
          <Text style={styles.resumenTexto}>Pedidos registrados</Text>
        </View>

        <TouchableOpacity style={styles.botonMini} onPress={cargarPedidos}>
          <Text style={styles.botonMiniTexto}>Actualizar</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.formCard}>
        <Text style={styles.formTitulo}>Nuevo pedido</Text>

        <Text style={styles.label}>Departamento origen</Text>
        <TextInput
          style={styles.input}
          value={departamentoOrigen}
          onChangeText={setDepartamentoOrigen}
          placeholder="Ejemplo: Guatemala"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Departamento destino</Text>
        <TextInput
          style={styles.input}
          value={departamentoDestino}
          onChangeText={setDepartamentoDestino}
          placeholder="Ejemplo: Quetzaltenango"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>CUI del cliente</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={cuiCliente}
          onChangeText={setCuiCliente}
          placeholder="Ejemplo: 100"
          placeholderTextColor="#94a3b8"
        />

        <Text style={styles.label}>Cantidad de cajas</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={cantidadCajas}
          onChangeText={setCantidadCajas}
          placeholder="Ejemplo: 2"
          placeholderTextColor="#94a3b8"
        />

        <TouchableOpacity style={styles.botonAzul} onPress={crearPedido}>
          <Text style={styles.textoBoton}>Crear pedido</Text>
        </TouchableOpacity>

        {mensaje ? <Text style={styles.mensaje}>{mensaje}</Text> : null}
      </View>

      <Text style={styles.seccionTitulo}>Pedidos registrados</Text>

      {cargando ? (
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      ) : pedidos.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.mensajeVacio}>No hay pedidos registrados.</Text>
        </View>
      ) : (
        pedidos.map((pedido, index) => (
          <View key={pedido.numeroPedido} style={styles.card}>
            <View style={styles.cardTop}>
              <View
                style={[
                  styles.estadoIcon,
                  pedido.estado === "Completado"
                    ? styles.estadoCompletado
                    : styles.estadoPendiente,
                ]}
              >
                <Text style={styles.estadoIconText}>
                  {pedido.estado === "Completado" ? "✓" : "!"}
                </Text>
              </View>

              <View style={styles.nombreBox}>
                <Text style={styles.nombre}>Pedido #{pedido.numeroPedido}</Text>
                <Text style={styles.posicion}>
                  Lista enlazada - Nodo #{index + 1}
                </Text>
              </View>
            </View>

            <View style={styles.rutaBox}>
              <View style={styles.rutaItem}>
                <Text style={styles.rutaLabel}>Origen</Text>
                <Text style={styles.rutaValor}>{pedido.departamentoOrigen}</Text>
              </View>

              <Text style={styles.rutaFlecha}>→</Text>

              <View style={styles.rutaItem}>
                <Text style={styles.rutaLabel}>Destino</Text>
                <Text style={styles.rutaValor}>{pedido.departamentoDestino}</Text>
              </View>
            </View>

          <View style={styles.detalleBox}>
            <Text style={styles.bloqueTitulo}>Cliente asociado</Text>
            <View style={styles.infoBloque}>
              <Text style={styles.detalleLabel}>Nombre</Text>
              <Text style={styles.detalleValor}>
                {pedido.cliente
                  ? `${pedido.cliente.nombre} ${pedido.cliente.apellidos}`
                  : "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>CUI</Text>
              <Text style={styles.detalleValor}>
                {pedido.cliente?.cui || "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>Teléfono</Text>
              <Text style={styles.detalleValor}>
                {pedido.cliente?.telefono || "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>Dirección</Text>
              <Text style={styles.detalleValor}>
                {pedido.cliente?.direccion || "No disponible"}
              </Text>
            </View>

            <Text style={styles.bloqueTitulo}>Repartidor asociado</Text>
            <View style={styles.infoBloque}>
              <Text style={styles.detalleLabel}>Nombre</Text>
              <Text style={styles.detalleValor}>
                {pedido.repartidor
                  ? `${pedido.repartidor.nombre} ${pedido.repartidor.apellidos}`
                  : "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>CUI</Text>
              <Text style={styles.detalleValor}>
                {pedido.repartidor?.cui || "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>Licencia</Text>
              <Text style={styles.detalleValor}>
                {pedido.repartidor?.licencia || "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>Teléfono</Text>
              <Text style={styles.detalleValor}>
                {pedido.repartidor?.telefono || "No disponible"}
              </Text>
            </View>

            <Text style={styles.bloqueTitulo}>Vehículo asociado</Text>
            <View style={styles.infoBloque}>
              <Text style={styles.detalleLabel}>Vehículo</Text>
              <Text style={styles.detalleValor}>
                {pedido.vehiculo
                  ? `${pedido.vehiculo.placa} - ${pedido.vehiculo.marca} ${pedido.vehiculo.modelo}`
                  : "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>Color</Text>
              <Text style={styles.detalleValor}>
                {pedido.vehiculo?.color || "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>Año</Text>
              <Text style={styles.detalleValor}>
                {pedido.vehiculo?.anio || "No disponible"}
              </Text>

              <Text style={styles.detalleLabel}>Transmisión</Text>
              <Text style={styles.detalleValor}>
                {pedido.vehiculo?.tipoTransmision || "No disponible"}
              </Text>
            </View>

            <Text style={styles.bloqueTitulo}>Cajas asignadas</Text>

            {pedido.cajas && pedido.cajas.length > 0 ? (
              pedido.cajas.map((caja, cajaIndex) => (
                <View key={caja.correlativo} style={styles.cajaCard}>
                  <Text style={styles.cajaTitulo}>
                    Caja #{caja.correlativo}
                  </Text>
                  <Text style={styles.cajaTexto}>
                    Posición en lista simple: #{cajaIndex + 1}
                  </Text>
                  <Text style={styles.cajaTexto}>
                    Fecha de ingreso: {formatearFecha(caja.fechaIngreso)}
                  </Text>
                </View>
              ))
            ) : (
              <Text style={styles.detalleValor}>No hay cajas asignadas.</Text>
            )}

            <View style={styles.detalleFila}>
              <Text style={styles.detalleLabel}>Estado</Text>
              <Text
                style={[
                  styles.detalleValor,
                  pedido.estado === "Completado"
                    ? styles.textoCompletado
                    : styles.textoPendiente,
                ]}
              >
                {pedido.estado}
              </Text>
            </View>
          </View>

            {pedido.estado !== "Completado" ? (
              <TouchableOpacity
                style={styles.botonVerde}
                onPress={() => completarPedido(pedido.numeroPedido)}
              >
                <Text style={styles.textoBoton}>Completar pedido</Text>
              </TouchableOpacity>
            ) : (
              <View style={styles.badgeCompletado}>
                <Text style={styles.badgeCompletadoTexto}>
                  Pedido finalizado correctamente
                </Text>
              </View>
            )}
          </View>
        ))
      )}
      

      <TouchableOpacity style={styles.botonActualizar} onPress={cargarPedidos}>
        <Text style={styles.textoBoton}>Actualizar pedidos</Text>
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
    backgroundColor: "#9333ea",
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
    color: "#9333ea",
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
  botonAzul: {
    backgroundColor: "#2563eb",
    padding: 16,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 8,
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
  estadoIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  estadoCompletado: {
    backgroundColor: "#dcfce7",
  },
  estadoPendiente: {
    backgroundColor: "#fef3c7",
  },
  estadoIconText: {
    fontSize: 24,
    fontWeight: "900",
    color: "#0f172a",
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
  rutaBox: {
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  rutaItem: {
    flex: 1,
  },
  rutaLabel: {
    color: "#64748b",
    fontSize: 12,
    fontWeight: "900",
    textTransform: "uppercase",
    marginBottom: 3,
  },
  rutaValor: {
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "900",
  },
  rutaFlecha: {
    color: "#9333ea",
    fontSize: 26,
    fontWeight: "900",
    marginHorizontal: 12,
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
  textoCompletado: {
    color: "#16a34a",
    fontWeight: "900",
  },
  textoPendiente: {
    color: "#d97706",
    fontWeight: "900",
  },
  botonVerde: {
    backgroundColor: "#16a34a",
    padding: 15,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 14,
  },
  badgeCompletado: {
    backgroundColor: "#dcfce7",
    borderRadius: 16,
    padding: 13,
    alignItems: "center",
    marginTop: 14,
  },
  badgeCompletadoTexto: {
    color: "#166534",
    fontSize: 14,
    fontWeight: "900",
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
  bloqueTitulo: {
  color: "#1e293b",
  fontSize: 17,
  fontWeight: "900",
  marginTop: 10,
  marginBottom: 8,
},
infoBloque: {
  backgroundColor: "#ffffff",
  borderRadius: 14,
  padding: 12,
  borderWidth: 1,
  borderColor: "#e2e8f0",
  marginBottom: 12,
},
cajaCard: {
  backgroundColor: "#ede9fe",
  borderRadius: 14,
  padding: 12,
  marginBottom: 10,
  borderWidth: 1,
  borderColor: "#ddd6fe",
},
cajaTitulo: {
  color: "#581c87",
  fontSize: 15,
  fontWeight: "900",
  marginBottom: 4,
},
cajaTexto: {
  color: "#475569",
  fontSize: 13,
  fontWeight: "700",
  marginBottom: 2,
},
});