package com.enlatadosmg.api.service;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.enlatadosmg.api.model.Repartidor;

class RepartidorServiceTest {

    private RepartidorService repartidorService;

    @BeforeEach
    void setUp() {
        repartidorService = new RepartidorService();
    }

    @Test
    void debeCrearRepartidorNuevo() {
        Repartidor repartidor = new Repartidor("9999", "Pedro", "Lopez", "A", "55559999");

        Repartidor creado = repartidorService.crearRepartidor(repartidor);

        assertNotNull(creado);
        assertEquals("9999", creado.getCui());
    }

    @Test
    void noDebeCrearRepartidorConCuiDuplicado() {
        Repartidor repartidor1 = new Repartidor("8888", "Carlos", "Perez", "B", "55558888");
        Repartidor repartidor2 = new Repartidor("8888", "Luis", "Ramirez", "C", "55557777");

        Repartidor creado1 = repartidorService.crearRepartidor(repartidor1);
        Repartidor creado2 = repartidorService.crearRepartidor(repartidor2);

        assertNotNull(creado1);
        assertNull(creado2);
    }

    @Test
    void debeAsignarPrimerRepartidorFIFO() {
        Repartidor asignado = repartidorService.asignarRepartidor();

        assertNotNull(asignado);
        assertEquals("1001", asignado.getCui());
    }

    @Test
    void debeDevolverRepartidorAlFinalDeLaCola() {
        Repartidor asignado = repartidorService.asignarRepartidor();

        repartidorService.devolverRepartidor(asignado);

        Repartidor primeroDespues = repartidorService.asignarRepartidor();

        assertNotNull(primeroDespues);
        assertEquals("1002", primeroDespues.getCui());
    }

    @Test
    void debeActualizarRepartidorExistente() {
        Repartidor actualizado = new Repartidor("1001", "MarioEditado", "Lopez", "A", "55551001");

        boolean resultado = repartidorService.actualizarRepartidor("1001", actualizado);

        assertTrue(resultado);

        Repartidor buscado = repartidorService.buscarPorCui("1001");
        assertEquals("MarioEditado", buscado.getNombre());
    }

    @Test
    void debeEliminarRepartidorExistente() {
        boolean eliminado = repartidorService.eliminarRepartidor("1001");

        assertTrue(eliminado);
        assertNull(repartidorService.buscarPorCui("1001"));
    }
}
