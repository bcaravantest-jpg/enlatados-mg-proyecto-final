package com.enlatadosmg.api;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RestController;

import com.enlatadosmg.api.dto.CrearPedidoRequest;
import com.enlatadosmg.api.model.Caja;
import com.enlatadosmg.api.model.Cliente;
import com.enlatadosmg.api.model.Pedido;
import com.enlatadosmg.api.model.Repartidor;
import com.enlatadosmg.api.model.Vehiculo;
import com.enlatadosmg.api.service.PedidoService;

@RestController
public class PedidoController {

    private final PedidoService pedidoService;

    public PedidoController(PedidoService pedidoService) {
        this.pedidoService = pedidoService;
    }

    @PostMapping("/api/pedidos")
    public Pedido crearPedido(@RequestBody CrearPedidoRequest request) {
        return pedidoService.crearPedido(request);
    }

    @GetMapping("/api/pedidos")
    public List<Pedido> listarPedidos() {
        return pedidoService.listarPedidos();
    }

    @GetMapping("/api/pedidos/{numeroPedido}")
    public Pedido buscarPedido(@PathVariable int numeroPedido) {
        return pedidoService.buscarPedido(numeroPedido);
    }

    @GetMapping("/api/pedidos/{numeroPedido}/cajas")
    public List<Caja> listarCajasDePedido(@PathVariable int numeroPedido) {
        return pedidoService.listarCajasDePedido(numeroPedido);
    }

    @GetMapping("/api/pedidos/{numeroPedido}/cliente")
    public Cliente obtenerClienteDePedido(@PathVariable int numeroPedido) {
        return pedidoService.obtenerClienteDePedido(numeroPedido);
    }

    @GetMapping("/api/pedidos/{numeroPedido}/repartidor")
    public Repartidor obtenerRepartidorDePedido(@PathVariable int numeroPedido) {
        return pedidoService.obtenerRepartidorDePedido(numeroPedido);
    }

    @GetMapping("/api/pedidos/{numeroPedido}/vehiculo")
    public Vehiculo obtenerVehiculoDePedido(@PathVariable int numeroPedido) {
        return pedidoService.obtenerVehiculoDePedido(numeroPedido);
    }

    @PutMapping("/api/pedidos/{numeroPedido}/completar")
    public String completarPedido(@PathVariable int numeroPedido) {
        return pedidoService.completarPedido(numeroPedido);
    }
}
