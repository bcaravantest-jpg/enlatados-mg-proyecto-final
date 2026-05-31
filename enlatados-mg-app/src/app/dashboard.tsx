import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { API_URL } from "./config";


type ResumenSistema = {
  totalUsuarios: number;
  totalCajasAlmacen: number;
  totalClientes: number;
  totalRepartidores: number;
  totalVehiculos: number;
  totalPedidos: number;
};

export default function DashboardScreen() {
  const [resumen, setResumen] = useState<ResumenSistema | null>(null);
  const [cargando, setCargando] = useState(true);

  const cargarResumen = async () => {
    try {
      setCargando(true);

      const respuesta = await fetch(`${API_URL}/api/resumen`);
      const datos = await respuesta.json();

      setResumen(datos);
    } catch (error) {
      console.log("Error al cargar resumen:", error);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarResumen();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.saludo}>Bienvenido</Text>
          <Text style={styles.titulo}>Enlatados MG</Text>
          <Text style={styles.subtitulo}>Panel de control logístico</Text>
        </View>

        <View style={styles.logoBox}>
          <Text style={styles.logoTexto}>MG</Text>
        </View>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitulo}>Sistema de Gestión</Text>
        <Text style={styles.bannerTexto}>
          Control de clientes, almacén, repartidores, vehículos, pedidos y reportes.
        </Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Resumen general</Text>

        <TouchableOpacity onPress={cargarResumen} style={styles.smallButton}>
          <Text style={styles.smallButtonText}>Actualizar</Text>
        </TouchableOpacity>
      </View>

      {cargando ? (
        <ActivityIndicator size="large" color="#ffffff" style={styles.loader} />
      ) : (
        <View style={styles.resumenGrid}>
          <ResumenCard
            titulo="Usuarios"
            valor={resumen?.totalUsuarios ?? 0}
            color="#2563eb"
            icono="👤"
          />
          <ResumenCard
            titulo="Clientes"
            valor={resumen?.totalClientes ?? 0}
            color="#16a34a"
            icono="🧾"
          />
          <ResumenCard
            titulo="Cajas"
            valor={resumen?.totalCajasAlmacen ?? 0}
            color="#f97316"
            icono="📦"
          />
          <ResumenCard
            titulo="Pedidos"
            valor={resumen?.totalPedidos ?? 0}
            color="#9333ea"
            icono="🚚"
          />
          <ResumenCard
            titulo="Repartidores"
            valor={resumen?.totalRepartidores ?? 0}
            color="#0891b2"
            icono="🧍"
          />
          <ResumenCard
            titulo="Vehículos"
            valor={resumen?.totalVehiculos ?? 0}
            color="#dc2626"
            icono="🚗"
          />
        </View>
      )}

      <Text style={styles.sectionTitleMenu}>Módulos del sistema</Text>

      <View style={styles.menuGrid}>

        <MenuButton
          titulo="Perfil"
          descripcion="Usuario actual"
          icono="👤"
          onPress={() => router.push("/perfil")}
        />
        <MenuButton
          titulo="Carga Masiva"
          descripcion="Archivos CSV"
          icono="📤"
          onPress={() => router.push("/carga-masiva")}
        />
        <MenuButton
          titulo="Usuarios"
          descripcion="Lista enlazada"
          icono="👤"
          onPress={() => router.push("/usuarios")}
        />
        <MenuButton
          titulo="Clientes"
          descripcion="Árbol AVL"
          icono="🌳"
          onPress={() => router.push("/clientes")}
        />
        <MenuButton
          titulo="Almacén"
          descripcion="Pila LIFO"
          icono="📦"
          onPress={() => router.push("/almacen")}
        />
        <MenuButton
          titulo="Repartidores"
          descripcion="Cola FIFO"
          icono="🧍"
          onPress={() => router.push("/repartidores")}
        />
        <MenuButton
          titulo="Vehículos"
          descripcion="Cola FIFO"
          icono="🚗"
          onPress={() => router.push("/vehiculos")}
        />
        <MenuButton
          titulo="Pedidos"
          descripcion="Lista enlazada"
          icono="📝"
          onPress={() => router.push("/pedidos")}
        />
        <MenuButton
          titulo="Reportes"
          descripcion="Graphviz"
          icono="📊"
          onPress={() => router.push("/reportes")}
        />
      </View>

      <TouchableOpacity style={styles.botonSalir} onPress={() => router.replace("/")}>
        <Text style={styles.textoSalir}>Cerrar sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function ResumenCard({
  titulo,
  valor,
  color,
  icono,
}: {
  titulo: string;
  valor: number;
  color: string;
  icono: string;
}) {
  return (
    <View style={styles.resumenCard}>
      <View style={[styles.iconCircle, { backgroundColor: color }]}>
        <Text style={styles.iconText}>{icono}</Text>
      </View>

      <Text style={styles.cardValor}>{valor}</Text>
      <Text style={styles.cardTitulo}>{titulo}</Text>
    </View>
  );
}

function MenuButton({
  titulo,
  descripcion,
  icono,
  onPress,
}: {
  titulo: string;
  descripcion: string;
  icono: string;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity style={styles.menuCard} onPress={onPress}>
      <Text style={styles.menuIcon}>{icono}</Text>
      <View style={styles.menuTextBox}>
        <Text style={styles.menuTitle}>{titulo}</Text>
        <Text style={styles.menuDescription}>{descripcion}</Text>
      </View>
      <Text style={styles.menuArrow}>›</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  content: {
    padding: 22,
    paddingBottom: 42,
  },
  header: {
    marginTop: 20,
    marginBottom: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  saludo: {
    color: "#93c5fd",
    fontSize: 15,
    fontWeight: "700",
  },
  titulo: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "900",
    marginTop: 4,
  },
  subtitulo: {
    color: "#cbd5e1",
    fontSize: 15,
    marginTop: 4,
  },
  logoBox: {
    width: 62,
    height: 62,
    borderRadius: 20,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  logoTexto: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "900",
  },
  banner: {
    backgroundColor: "#1e293b",
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: "#334155",
    marginBottom: 24,
  },
  bannerTitulo: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "900",
    marginBottom: 8,
  },
  bannerTexto: {
    color: "#cbd5e1",
    fontSize: 15,
    lineHeight: 22,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "900",
  },
  sectionTitleMenu: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "900",
    marginTop: 28,
    marginBottom: 14,
  },
  smallButton: {
    backgroundColor: "#2563eb",
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 14,
  },
  smallButtonText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "800",
  },
  loader: {
    marginVertical: 40,
  },
  resumenGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
  resumenCard: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 18,
    alignItems: "center",
    minHeight: 150,
    justifyContent: "center",
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  iconText: {
    fontSize: 22,
  },
  cardValor: {
    fontSize: 32,
    fontWeight: "900",
    color: "#0f172a",
  },
  cardTitulo: {
    fontSize: 14,
    color: "#64748b",
    fontWeight: "800",
    marginTop: 4,
    textAlign: "center",
  },
  menuGrid: {
    gap: 12,
  },
  menuCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 18,
    flexDirection: "row",
    alignItems: "center",
  },
  menuIcon: {
    fontSize: 28,
    marginRight: 14,
  },
  menuTextBox: {
    flex: 1,
  },
  menuTitle: {
    color: "#1e293b",
    fontSize: 18,
    fontWeight: "900",
  },
  menuDescription: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 2,
  },
  menuArrow: {
    fontSize: 32,
    color: "#2563eb",
    fontWeight: "900",
  },
  botonSalir: {
    backgroundColor: "#ef4444",
    padding: 17,
    borderRadius: 18,
    alignItems: "center",
    marginTop: 28,
  },
  textoSalir: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900",
  },
});