package com.enlatadosmg.api.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.enlatadosmg.api.model.Repartidor;
import com.enlatadosmg.api.structures.Cola;

@Service
public class RepartidorService {

    private final Cola<Repartidor> colaRepartidores = new Cola<>();

    public RepartidorService() {
        colaRepartidores.enqueue(new Repartidor("1001", "Mario", "Lopez", "A", "55551001"));
        colaRepartidores.enqueue(new Repartidor("1002", "Kevin", "Garcia", "B", "55551002"));
        colaRepartidores.enqueue(new Repartidor("1003", "Fernando", "Perez", "C", "55551003"));
    }

    public Repartidor crearRepartidor(Repartidor repartidor) {
        Repartidor existente = buscarPorCui(repartidor.getCui());

        if (existente != null) {
            return null;
        }

        colaRepartidores.enqueue(repartidor);
        return repartidor;
    }

    public List<Repartidor> listarRepartidores() {
        return colaRepartidores.listar();
    }

    public Repartidor verSiguienteRepartidor() {
        return colaRepartidores.peek();
    }

    public Repartidor asignarRepartidor() {
        return colaRepartidores.dequeue();
    }

    public void devolverRepartidor(Repartidor repartidor) {
        if (repartidor != null) {
            colaRepartidores.enqueue(repartidor);
        }
    }

    public int obtenerCantidadRepartidores() {
        return colaRepartidores.getTamanio();
    }

    public Repartidor buscarPorCui(String cui) {
        for (Repartidor repartidor : colaRepartidores.listar()) {
            if (repartidor.getCui().equals(cui)) {
                return repartidor;
            }
        }

        return null;
    }

    public boolean actualizarRepartidor(String cui, Repartidor repartidorActualizado) {
        boolean encontrado = false;
        Cola<Repartidor> colaTemporal = new Cola<>();

        while (!colaRepartidores.estaVacia()) {
            Repartidor actual = colaRepartidores.dequeue();

            if (actual.getCui().equals(cui)) {
                actual.setNombre(repartidorActualizado.getNombre());
                actual.setApellidos(repartidorActualizado.getApellidos());
                actual.setLicencia(repartidorActualizado.getLicencia());
                actual.setTelefono(repartidorActualizado.getTelefono());
                encontrado = true;
            }

            colaTemporal.enqueue(actual);
        }

        while (!colaTemporal.estaVacia()) {
            colaRepartidores.enqueue(colaTemporal.dequeue());
        }

        return encontrado;
    }

    public boolean eliminarRepartidor(String cui) {
        boolean eliminado = false;
        Cola<Repartidor> colaTemporal = new Cola<>();

        while (!colaRepartidores.estaVacia()) {
            Repartidor actual = colaRepartidores.dequeue();

            if (actual.getCui().equals(cui)) {
                eliminado = true;
            } else {
                colaTemporal.enqueue(actual);
            }
        }

        while (!colaTemporal.estaVacia()) {
            colaRepartidores.enqueue(colaTemporal.dequeue());
        }

        return eliminado;
    }
}
