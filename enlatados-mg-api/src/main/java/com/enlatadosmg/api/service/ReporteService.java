package com.enlatadosmg.api.service;

import java.io.File;
import java.io.FileWriter;
import java.util.List;

import org.springframework.stereotype.Service;

import com.enlatadosmg.api.model.Caja;
import com.enlatadosmg.api.model.Cliente;
import com.enlatadosmg.api.model.Pedido;
import com.enlatadosmg.api.model.Repartidor;
import com.enlatadosmg.api.model.Usuario;
import com.enlatadosmg.api.model.Vehiculo;

@Service
public class ReporteService {

    private final UsuarioService usuarioService;
    private final AlmacenService almacenService;
    private final ClienteService clienteService;
    private final RepartidorService repartidorService;
    private final VehiculoService vehiculoService;
    private final PedidoService pedidoService;

    private static final String RUTA_REPORTES = "C:\\EnlatadosMG_Reportes\\";

    public ReporteService(UsuarioService usuarioService,
                          AlmacenService almacenService,
                          ClienteService clienteService,
                          RepartidorService repartidorService,
                          VehiculoService vehiculoService,
                          PedidoService pedidoService) {
        this.usuarioService = usuarioService;
        this.almacenService = almacenService;
        this.clienteService = clienteService;
        this.repartidorService = repartidorService;
        this.vehiculoService = vehiculoService;
        this.pedidoService = pedidoService;
    }

    public String generarReporteUsuarios() {
        List<Usuario> usuarios = usuarioService.listarUsuarios();

        StringBuilder dot = new StringBuilder();
        dot.append("digraph G {\n");
        dot.append("rankdir=LR;\n");
        dot.append("node [shape=record, style=filled, fillcolor=lightblue];\n");
        dot.append("titulo [label=\"Lista enlazada de usuarios\", shape=box, fillcolor=lightyellow];\n");

        for (int i = 0; i < usuarios.size(); i++) {
            Usuario u = usuarios.get(i);
            dot.append("u").append(i).append(" [label=\"{ID: ")
                    .append(u.getId()).append("|Nombre: ")
                    .append(u.getNombre()).append(" ")
                    .append(u.getApellidos()).append("}\"];\n");

            if (i < usuarios.size() - 1) {
                dot.append("u").append(i).append(" -> u").append(i + 1).append(";\n");
            }
        }

        dot.append("}\n");

        return generarImagen("usuarios", dot.toString());
    }

    public String generarReporteAlmacen() {
        List<Caja> cajas = almacenService.listarCajas();

        StringBuilder dot = new StringBuilder();
        dot.append("digraph G {\n");
        dot.append("rankdir=TB;\n");
        dot.append("node [shape=record, style=filled, fillcolor=lightgreen];\n");
        dot.append("titulo [label=\"Pila de cajas LIFO\", shape=box, fillcolor=lightyellow];\n");

        for (int i = 0; i < cajas.size(); i++) {
            Caja c = cajas.get(i);
            dot.append("c").append(i).append(" [label=\"{Caja ")
                    .append(c.getCorrelativo()).append("|Fecha: ")
                    .append(c.getFechaIngreso()).append("}\"];\n");

            if (i < cajas.size() - 1) {
                dot.append("c").append(i).append(" -> c").append(i + 1).append(";\n");
            }
        }

        dot.append("}\n");

        return generarImagen("almacen", dot.toString());
    }

    public String generarReporteClientes() {
        List<Cliente> clientes = clienteService.listarClientes();

        StringBuilder dot = new StringBuilder();
        dot.append("digraph G {\n");
        dot.append("node [shape=record, style=filled, fillcolor=lightcyan];\n");
        dot.append("titulo [label=\"Árbol AVL de clientes - recorrido inorden\", shape=box, fillcolor=lightyellow];\n");
        dot.append("rankdir=LR;\n");

        for (int i = 0; i < clientes.size(); i++) {
            Cliente c = clientes.get(i);
            dot.append("cli").append(i).append(" [label=\"{CUI: ")
                    .append(c.getCui()).append("|")
                    .append(c.getNombre()).append(" ")
                    .append(c.getApellidos()).append("}\"];\n");

            if (i < clientes.size() - 1) {
                dot.append("cli").append(i).append(" -> cli").append(i + 1).append(";\n");
            }
        }

        dot.append("}\n");

        return generarImagen("clientes_avl", dot.toString());
    }

    public String generarReporteRepartidores() {
        List<Repartidor> repartidores = repartidorService.listarRepartidores();

        StringBuilder dot = new StringBuilder();
        dot.append("digraph G {\n");
        dot.append("rankdir=LR;\n");
        dot.append("node [shape=record, style=filled, fillcolor=lightpink];\n");
        dot.append("titulo [label=\"Cola FIFO de repartidores\", shape=box, fillcolor=lightyellow];\n");

        for (int i = 0; i < repartidores.size(); i++) {
            Repartidor r = repartidores.get(i);
            dot.append("r").append(i).append(" [label=\"{CUI: ")
                    .append(r.getCui()).append("|")
                    .append(r.getNombre()).append(" ")
                    .append(r.getApellidos()).append("|Licencia: ")
                    .append(r.getLicencia()).append("}\"];\n");

            if (i < repartidores.size() - 1) {
                dot.append("r").append(i).append(" -> r").append(i + 1).append(";\n");
            }
        }

        dot.append("}\n");

        return generarImagen("repartidores", dot.toString());
    }

    public String generarReporteVehiculos() {
        List<Vehiculo> vehiculos = vehiculoService.listarVehiculos();

        StringBuilder dot = new StringBuilder();
        dot.append("digraph G {\n");
        dot.append("rankdir=LR;\n");
        dot.append("node [shape=record, style=filled, fillcolor=lightgray];\n");
        dot.append("titulo [label=\"Cola FIFO de vehículos\", shape=box, fillcolor=lightyellow];\n");

        for (int i = 0; i < vehiculos.size(); i++) {
            Vehiculo v = vehiculos.get(i);
            dot.append("v").append(i).append(" [label=\"{Placa: ")
                    .append(v.getPlaca()).append("|")
                    .append(v.getMarca()).append(" ")
                    .append(v.getModelo()).append("|")
                    .append(v.getColor()).append("}\"];\n");

            if (i < vehiculos.size() - 1) {
                dot.append("v").append(i).append(" -> v").append(i + 1).append(";\n");
            }
        }

        dot.append("}\n");

        return generarImagen("vehiculos", dot.toString());
    }

    public String generarReportePedidos() {
        List<Pedido> pedidos = pedidoService.listarPedidos();

        StringBuilder dot = new StringBuilder();
        dot.append("digraph G {\n");
        dot.append("rankdir=LR;\n");
        dot.append("node [shape=record, style=filled, fillcolor=orange];\n");
        dot.append("titulo [label=\"Lista enlazada de pedidos\", shape=box, fillcolor=lightyellow];\n");

        for (int i = 0; i < pedidos.size(); i++) {
            Pedido p = pedidos.get(i);
            dot.append("p").append(i).append(" [label=\"{Pedido #")
                    .append(p.getNumeroPedido()).append("|Origen: ")
                    .append(p.getDepartamentoOrigen()).append("|Destino: ")
                    .append(p.getDepartamentoDestino()).append("|Cajas: ")
                    .append(p.getNumeroCajas()).append("|Estado: ")
                    .append(p.getEstado()).append("}\"];\n");

            if (i < pedidos.size() - 1) {
                dot.append("p").append(i).append(" -> p").append(i + 1).append(";\n");
            }
        }

        dot.append("}\n");

        return generarImagen("pedidos", dot.toString());
    }

    private String generarImagen(String nombreArchivo, String contenidoDot) {
        try {
            File carpeta = new File(RUTA_REPORTES);

            if (!carpeta.exists()) {
                carpeta.mkdirs();
            }

            String rutaDot = RUTA_REPORTES + nombreArchivo + ".dot";
            String rutaPng = RUTA_REPORTES + nombreArchivo + ".png";

            try (FileWriter writer = new FileWriter(rutaDot)) {
                writer.write(contenidoDot);
            }

            ProcessBuilder processBuilder = new ProcessBuilder(
                    "dot",
                    "-Tpng",
                    rutaDot,
                    "-o",
                    rutaPng
            );

            Process proceso = processBuilder.start();
            int resultado = proceso.waitFor();

            if (resultado == 0) {
                return "Reporte generado correctamente: " + rutaPng;
            }

            return "No se pudo generar el reporte con Graphviz.";

        } catch (Exception e) {
            return "Error al generar reporte: " + e.getMessage();
        }
    }
}
