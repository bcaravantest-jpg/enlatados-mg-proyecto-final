package com.enlatadosmg.api.service;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.enlatadosmg.api.model.Caja;

class AlmacenServiceTest {

    private AlmacenService almacenService;

    @BeforeEach
    void setUp() {
        almacenService = new AlmacenService();
    }

    @Test
    void debeAgregarCajaConCorrelativoYFecha() {
        Caja caja = almacenService.agregarCaja();

        assertNotNull(caja);
        assertEquals(1, caja.getCorrelativo());
        assertNotNull(caja.getFechaIngreso());
        assertEquals(1, almacenService.obtenerCantidadCajas());
    }

    @Test
    void debeCargarCajasIniciales() {
        List<Caja> cajas = almacenService.cargarCajasIniciales(3);

        assertEquals(3, cajas.size());
        assertEquals(3, almacenService.obtenerCantidadCajas());
    }

    @Test
    void debeVerUltimaCajaSinExtraerla() {
        almacenService.agregarCaja(); // Caja #1
        almacenService.agregarCaja(); // Caja #2

        Caja ultima = almacenService.verUltimaCaja();

        assertNotNull(ultima);
        assertEquals(2, ultima.getCorrelativo());
        assertEquals(2, almacenService.obtenerCantidadCajas());
    }

    @Test
    void debeExtraerUltimaCajaLIFO() {
        almacenService.agregarCaja(); // Caja #1
        almacenService.agregarCaja(); // Caja #2
        almacenService.agregarCaja(); // Caja #3

        Caja extraida = almacenService.extraerCaja();

        assertNotNull(extraida);
        assertEquals(3, extraida.getCorrelativo());
        assertEquals(2, almacenService.obtenerCantidadCajas());
    }

    @Test
    void debeExtraerCajasEnOrdenLIFO() {
        almacenService.agregarCaja(); // Caja #1
        almacenService.agregarCaja(); // Caja #2
        almacenService.agregarCaja(); // Caja #3

        Caja caja1 = almacenService.extraerCaja();
        Caja caja2 = almacenService.extraerCaja();
        Caja caja3 = almacenService.extraerCaja();

        assertEquals(3, caja1.getCorrelativo());
        assertEquals(2, caja2.getCorrelativo());
        assertEquals(1, caja3.getCorrelativo());
        assertEquals(0, almacenService.obtenerCantidadCajas());
    }

    @Test
    void debeRetornarNullSiLaPilaEstaVaciaAlExtraer() {
        Caja caja = almacenService.extraerCaja();

        assertNull(caja);
    }
}