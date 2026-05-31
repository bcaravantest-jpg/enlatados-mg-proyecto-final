package com.enlatadosmg.api.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;

import com.enlatadosmg.api.model.Caja;
import com.enlatadosmg.api.structures.Pila;

@Service
public class AlmacenService {

    private final Pila<Caja> pilaCajas = new Pila<>();
    private int correlativoActual = 1;

    public Caja agregarCaja() {
        Caja nuevaCaja = new Caja(correlativoActual, LocalDateTime.now());
        pilaCajas.push(nuevaCaja);
        correlativoActual++;

        return nuevaCaja;
    }

    public List<Caja> listarCajas() {
        return pilaCajas.listar();
    }

    public Caja verUltimaCaja() {
        return pilaCajas.peek();
    }

    public Caja extraerCaja() {
        return pilaCajas.pop();
    }

    public int obtenerCantidadCajas() {
        return pilaCajas.getTamanio();
    }

    public List<Caja> cargarCajasIniciales(int cantidad) {
        for (int i = 0; i < cantidad; i++) {
            agregarCaja();
        }

        return listarCajas();
    }
}
