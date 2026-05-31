package com.enlatadosmg.api.service;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.enlatadosmg.api.dto.CrearPedidoRequest;
import com.enlatadosmg.api.model.Pedido;

class PedidoServiceTest {

    private PedidoService pedidoService;
    private ClienteService clienteService;
    private RepartidorService repartidorService;
    private VehiculoService vehiculoService;
    private AlmacenService almacenService;

    @BeforeEach
    void setUp() {
        clienteService = new ClienteService();
        repartidorService = new RepartidorService();
        vehiculoService = new VehiculoService();
        almacenService = new AlmacenService();

        pedidoService = new PedidoService(
                clienteService,
                repartidorService,
                vehiculoService,
                almacenService
        );
    }

    @Test
    void debeCrearPedidoCorrectamente() {
        almacenService.cargarCajasIniciales(5);

        CrearPedidoRequest request = new CrearPedidoRequest(
                "Guatemala",
                "Quetzaltenango",
                "100",
                2
        );

        Pedido pedido = pedidoService.crearPedido(request);

        assertNotNull(pedido);
        assertEquals(1, pedido.getNumeroPedido());
        assertEquals("Guatemala", pedido.getDepartamentoOrigen());
        assertEquals("Quetzaltenango", pedido.getDepartamentoDestino());
        assertEquals("Pendiente", pedido.getEstado());
        assertEquals(2, pedido.getNumeroCajas());

        assertNotNull(pedido.getCliente());
        assertNotNull(pedido.getRepartidor());
        assertNotNull(pedido.getVehiculo());

        assertEquals(1, pedidoService.listarPedidos().size());
        assertEquals(3, almacenService.obtenerCantidadCajas());
    }

    @Test
    void debeAsignarPrimerRepartidorYPrimerVehiculoFIFO() {
        almacenService.cargarCajasIniciales(3);

        CrearPedidoRequest request = new CrearPedidoRequest(
                "Guatemala",
                "Escuintla",
                "100",
                1
        );

        Pedido pedido = pedidoService.crearPedido(request);

        assertEquals("1001", pedido.getRepartidor().getCui());
        assertEquals("P001ABC", pedido.getVehiculo().getPlaca());
    }

    @Test
    void debeExtraerCajasDelAlmacenAlCrearPedido() {
        almacenService.cargarCajasIniciales(4);

        CrearPedidoRequest request = new CrearPedidoRequest(
                "Guatemala",
                "Jutiapa",
                "100",
                2
        );

        Pedido pedido = pedidoService.crearPedido(request);

        assertEquals(2, pedido.getNumeroCajas());
        assertEquals(2, almacenService.obtenerCantidadCajas());
        assertEquals(2, pedido.getCajas().size());
    }

    @Test
    void debeCompletarPedidoYDevolverRepartidorYVehiculoALasColas() {
        almacenService.cargarCajasIniciales(3);

        CrearPedidoRequest request = new CrearPedidoRequest(
                "Guatemala",
                "Petén",
                "100",
                1
        );

        Pedido pedido = pedidoService.crearPedido(request);

        String resultado = pedidoService.completarPedido(pedido.getNumeroPedido());

        assertEquals("Completado", pedido.getEstado());
        assertTrue(resultado.contains("Pedido completado correctamente"));
    }

    @Test
    void noDebeCrearPedidoSiClienteNoExiste() {
        almacenService.cargarCajasIniciales(3);

        CrearPedidoRequest request = new CrearPedidoRequest(
                "Guatemala",
                "Sololá",
                "999999",
                1
        );

        RuntimeException exception = assertThrows(RuntimeException.class, () -> {
            pedidoService.crearPedido(request);
        });

        assertTrue(exception.getMessage().contains("No existe cliente"));
    }

    @Test
    void noDebeCrearPedidoSiCantidadCajasEsCero() {
        almacenService.cargarCajasIniciales(3);

        CrearPedidoRequest request = new CrearPedidoRequest(
                "Guatemala",
                "Sololá",
                "100",
                0
        );

        RuntimeException exception = assertThrows(RuntimeException.class, () -> {
            pedidoService.crearPedido(request);
        });

        assertTrue(exception.getMessage().contains("mayor a cero"));
    }

    @Test
    void noDebeCrearPedidoSiNoHaySuficientesCajas() {
        almacenService.cargarCajasIniciales(1);

        CrearPedidoRequest request = new CrearPedidoRequest(
                "Guatemala",
                "Zacapa",
                "100",
                5
        );

        RuntimeException exception = assertThrows(RuntimeException.class, () -> {
            pedidoService.crearPedido(request);
        });

        assertTrue(exception.getMessage().contains("No hay suficientes cajas"));
    }

    @Test
    void debeBuscarPedidoPorNumero() {
        almacenService.cargarCajasIniciales(3);

        CrearPedidoRequest request = new CrearPedidoRequest(
                "Guatemala",
                "Alta Verapaz",
                "100",
                1
        );

        Pedido creado = pedidoService.crearPedido(request);
        Pedido encontrado = pedidoService.buscarPedido(creado.getNumeroPedido());

        assertNotNull(encontrado);
        assertEquals(creado.getNumeroPedido(), encontrado.getNumeroPedido());
    }

    @Test
    void debeRetornarNullSiPedidoNoExiste() {
        Pedido pedido = pedidoService.buscarPedido(999);

        assertNull(pedido);
    }
}
