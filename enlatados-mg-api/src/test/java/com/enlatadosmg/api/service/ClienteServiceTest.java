package com.enlatadosmg.api.service;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.enlatadosmg.api.model.Cliente;

class ClienteServiceTest {

    private ClienteService clienteService;

    @BeforeEach
    void setUp() {
        clienteService = new ClienteService();
    }

    @Test
    void debeCrearClienteNuevo() {
        Cliente cliente = new Cliente("999", "Pedro", "Lopez", "55559999", "Guatemala");

        Cliente creado = clienteService.crearCliente(cliente);

        assertNotNull(creado);
        assertEquals("999", creado.getCui());
        assertEquals("Pedro", creado.getNombre());
    }

    @Test
    void noDebeCrearClienteConCuiDuplicado() {
        Cliente cliente1 = new Cliente("888", "Carlos", "Perez", "55558888", "Mixco");
        Cliente cliente2 = new Cliente("888", "Luis", "Ramirez", "55557777", "Villa Nueva");

        Cliente creado1 = clienteService.crearCliente(cliente1);
        Cliente creado2 = clienteService.crearCliente(cliente2);

        assertNotNull(creado1);
        assertNull(creado2);
    }

    @Test
    void debeBuscarClientePorCui() {
        Cliente cliente = clienteService.buscarCliente("100");

        assertNotNull(cliente);
        assertEquals("100", cliente.getCui());
    }

    @Test
    void debeRetornarNullSiClienteNoExiste() {
        Cliente cliente = clienteService.buscarCliente("000000");

        assertNull(cliente);
    }

    @Test
    void debeActualizarClienteExistente() {
        Cliente actualizado = new Cliente("100", "MariaActualizada", "Rodriguez", "55550004", "Petén");

        boolean resultado = clienteService.actualizarCliente("100", actualizado);

        assertTrue(resultado);

        Cliente clienteBuscado = clienteService.buscarCliente("100");
        assertEquals("MariaActualizada", clienteBuscado.getNombre());
    }

    @Test
    void debeEliminarClienteExistente() {
        boolean eliminado = clienteService.eliminarCliente("100");

        assertTrue(eliminado);
        assertNull(clienteService.buscarCliente("100"));
    }
}
