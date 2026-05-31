package com.enlatadosmg.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.enlatadosmg.api.dto.ResumenSistemaResponse;
import com.enlatadosmg.api.service.AlmacenService;
import com.enlatadosmg.api.service.ClienteService;
import com.enlatadosmg.api.service.PedidoService;
import com.enlatadosmg.api.service.RepartidorService;
import com.enlatadosmg.api.service.UsuarioService;
import com.enlatadosmg.api.service.VehiculoService;

@RestController
public class ResumenController {

    private final UsuarioService usuarioService;
    private final AlmacenService almacenService;
    private final ClienteService clienteService;
    private final RepartidorService repartidorService;
    private final VehiculoService vehiculoService;
    private final PedidoService pedidoService;

    public ResumenController(UsuarioService usuarioService,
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

    @GetMapping("/api/resumen")
    public ResumenSistemaResponse obtenerResumen() {
        return new ResumenSistemaResponse(
                usuarioService.listarUsuarios().size(),
                almacenService.obtenerCantidadCajas(),
                clienteService.listarClientes().size(),
                repartidorService.obtenerCantidadRepartidores(),
                vehiculoService.obtenerCantidadVehiculos(),
                pedidoService.listarPedidos().size()
        );
    }
}