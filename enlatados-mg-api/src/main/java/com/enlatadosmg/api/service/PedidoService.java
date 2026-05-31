package com.enlatadosmg.api.service;

import java.time.LocalDateTime;

import java.util.List;

import org.springframework.stereotype.Service;

import com.enlatadosmg.api.dto.CrearPedidoRequest;
import com.enlatadosmg.api.model.Caja;
import com.enlatadosmg.api.model.Cliente;
import com.enlatadosmg.api.model.Pedido;
import com.enlatadosmg.api.model.Repartidor;
import com.enlatadosmg.api.model.Vehiculo;
import com.enlatadosmg.api.structures.ListaEnlazada;
import com.enlatadosmg.api.structures.ListaSimple;

@Service
public class PedidoService {

    private final ListaEnlazada<Pedido> pedidos = new ListaEnlazada<>();
    private int numeroPedidoActual = 1;

    private final ClienteService clienteService;
    private final RepartidorService repartidorService;
    private final VehiculoService vehiculoService;
    private final AlmacenService almacenService;

    public PedidoService(ClienteService clienteService,
                         RepartidorService repartidorService,
                         VehiculoService vehiculoService,
                         AlmacenService almacenService) {
        this.clienteService = clienteService;
        this.repartidorService = repartidorService;
        this.vehiculoService = vehiculoService;
        this.almacenService = almacenService;
    }

    public Pedido crearPedido(CrearPedidoRequest request) {

        Cliente cliente = clienteService.buscarCliente(request.getCuiCliente());

        if (cliente == null) {
            throw new RuntimeException("No existe cliente con CUI: " + request.getCuiCliente());
        }

        if (request.getCantidadCajas() <= 0) {
            throw new RuntimeException("La cantidad de cajas debe ser mayor a cero");
        }

        if (almacenService.obtenerCantidadCajas() < request.getCantidadCajas()) {
            throw new RuntimeException("No hay suficientes cajas en almacén");
        }

        Repartidor repartidor = repartidorService.asignarRepartidor();

        if (repartidor == null) {
            throw new RuntimeException("No hay repartidores disponibles");
        }

        Vehiculo vehiculo = vehiculoService.asignarVehiculo();

        if (vehiculo == null) {
            repartidorService.devolverRepartidor(repartidor);
            throw new RuntimeException("No hay vehículos disponibles");
        }

        ListaSimple<Caja> cajasPedido = new ListaSimple<>();

        for (int i = 0; i < request.getCantidadCajas(); i++) {
            Caja caja = almacenService.extraerCaja();
            cajasPedido.agregar(caja);
        }

        Pedido nuevoPedido = new Pedido(
                numeroPedidoActual,
                request.getDepartamentoOrigen(),
                request.getDepartamentoDestino(),
                LocalDateTime.now(),
                cliente,
                repartidor,
                vehiculo,
                cajasPedido,
                cajasPedido.getTamanio(),
                "Pendiente"
        );

        pedidos.agregar(nuevoPedido);
        numeroPedidoActual++;

        return nuevoPedido;
    }

    public List<Pedido> listarPedidos() {
        return pedidos.listar();
    }

    public Pedido buscarPedido(int numeroPedido) {
        for (Pedido pedido : pedidos.listar()) {
            if (pedido.getNumeroPedido() == numeroPedido) {
                return pedido;
            }
        }

        return null;
    }

    public List<Caja> listarCajasDePedido(int numeroPedido) {
        Pedido pedido = buscarPedido(numeroPedido);

        if (pedido == null) {
            return null;
        }

        return pedido.getCajas();
    }

    public Cliente obtenerClienteDePedido(int numeroPedido) {
        Pedido pedido = buscarPedido(numeroPedido);

        if (pedido == null) {
            return null;
        }

        return pedido.getCliente();
    }

    public Repartidor obtenerRepartidorDePedido(int numeroPedido) {
        Pedido pedido = buscarPedido(numeroPedido);

        if (pedido == null) {
            return null;
        }

        return pedido.getRepartidor();
    }

    public Vehiculo obtenerVehiculoDePedido(int numeroPedido) {
        Pedido pedido = buscarPedido(numeroPedido);

        if (pedido == null) {
            return null;
        }

        return pedido.getVehiculo();
    }

    public String completarPedido(int numeroPedido) {
        Pedido pedido = buscarPedido(numeroPedido);

        if (pedido == null) {
            return "No se encontró el pedido con número: " + numeroPedido;
        }

        if (pedido.getEstado().equalsIgnoreCase("Completado")) {
            return "El pedido ya se encuentra completado";
        }

        pedido.setEstado("Completado");

        repartidorService.devolverRepartidor(pedido.getRepartidor());
        vehiculoService.devolverVehiculo(pedido.getVehiculo());

        return "Pedido completado correctamente. Repartidor y vehículo devueltos a sus colas.";
    }
}
