package com.enlatadosmg.api.service;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.enlatadosmg.api.model.Vehiculo;

class VehiculoServiceTest {

    private VehiculoService vehiculoService;

    @BeforeEach
    void setUp() {
        vehiculoService = new VehiculoService();
    }

    @Test
    void debeCrearVehiculoNuevo() {
        Vehiculo vehiculo = new Vehiculo("P999XYZ", "Toyota", "Corolla", "Negro", 2022, "Automático");

        Vehiculo creado = vehiculoService.crearVehiculo(vehiculo);

        assertNotNull(creado);
        assertEquals("P999XYZ", creado.getPlaca());
    }

    @Test
    void noDebeCrearVehiculoConPlacaDuplicada() {
        Vehiculo vehiculo1 = new Vehiculo("P888XYZ", "Toyota", "Hilux", "Blanco", 2020, "Mecánico");
        Vehiculo vehiculo2 = new Vehiculo("P888XYZ", "Nissan", "Frontier", "Gris", 2021, "Automático");

        Vehiculo creado1 = vehiculoService.crearVehiculo(vehiculo1);
        Vehiculo creado2 = vehiculoService.crearVehiculo(vehiculo2);

        assertNotNull(creado1);
        assertNull(creado2);
    }

    @Test
    void debeBuscarVehiculoPorPlaca() {
        Vehiculo vehiculo = vehiculoService.buscarPorPlaca("P001ABC");

        assertNotNull(vehiculo);
        assertEquals("P001ABC", vehiculo.getPlaca());
    }

    @Test
    void debeAsignarPrimerVehiculoFIFO() {
        Vehiculo asignado = vehiculoService.asignarVehiculo();

        assertNotNull(asignado);
        assertEquals("P001ABC", asignado.getPlaca());
    }

    @Test
    void debeDevolverVehiculoAlFinalDeLaCola() {
        Vehiculo asignado = vehiculoService.asignarVehiculo();

        vehiculoService.devolverVehiculo(asignado);

        Vehiculo primeroDespues = vehiculoService.asignarVehiculo();

        assertNotNull(primeroDespues);
        assertEquals("P002DEF", primeroDespues.getPlaca());
    }

    @Test
    void debeActualizarVehiculoExistente() {
        Vehiculo actualizado = new Vehiculo("P001ABC", "ToyotaEditado", "Hilux", "Blanco", 2020, "Mecánico");

        boolean resultado = vehiculoService.actualizarVehiculo("P001ABC", actualizado);

        assertTrue(resultado);

        Vehiculo buscado = vehiculoService.buscarPorPlaca("P001ABC");
        assertEquals("ToyotaEditado", buscado.getMarca());
    }

    @Test
    void debeEliminarVehiculoExistente() {
        boolean eliminado = vehiculoService.eliminarVehiculo("P001ABC");

        assertTrue(eliminado);
        assertNull(vehiculoService.buscarPorPlaca("P001ABC"));
    }
}
