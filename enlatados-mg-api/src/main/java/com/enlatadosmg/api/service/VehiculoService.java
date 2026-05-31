	package com.enlatadosmg.api.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.enlatadosmg.api.model.Vehiculo;
import com.enlatadosmg.api.structures.Cola;

@Service
public class VehiculoService {

    private final Cola<Vehiculo> colaVehiculos = new Cola<>();

    public VehiculoService() {
        colaVehiculos.enqueue(new Vehiculo("P001ABC", "Toyota", "Hilux", "Blanco", 2020, "Mecánico"));
        colaVehiculos.enqueue(new Vehiculo("P002DEF", "Nissan", "Frontier", "Gris", 2021, "Automático"));
        colaVehiculos.enqueue(new Vehiculo("P003GHI", "Mazda", "BT-50", "Rojo", 2019, "Mecánico"));
    }

    public Vehiculo crearVehiculo(Vehiculo vehiculo) {
        Vehiculo existente = buscarPorPlaca(vehiculo.getPlaca());

        if (existente != null) {
            return null;
        }

        colaVehiculos.enqueue(vehiculo);
        return vehiculo;
    }

    public List<Vehiculo> listarVehiculos() {
        return colaVehiculos.listar();
    }

    public Vehiculo verSiguienteVehiculo() {
        return colaVehiculos.peek();
    }

    public Vehiculo asignarVehiculo() {
        return colaVehiculos.dequeue();
    }

    public void devolverVehiculo(Vehiculo vehiculo) {
        if (vehiculo != null) {
            colaVehiculos.enqueue(vehiculo);
        }
    }

    public int obtenerCantidadVehiculos() {
        return colaVehiculos.getTamanio();
    }

    public Vehiculo buscarPorPlaca(String placa) {
        for (Vehiculo vehiculo : colaVehiculos.listar()) {
            if (vehiculo.getPlaca().equalsIgnoreCase(placa)) {
                return vehiculo;
            }
        }

        return null;
    }

    public boolean actualizarVehiculo(String placa, Vehiculo vehiculoActualizado) {
        boolean encontrado = false;
        Cola<Vehiculo> colaTemporal = new Cola<>();

        while (!colaVehiculos.estaVacia()) {
            Vehiculo actual = colaVehiculos.dequeue();

            if (actual.getPlaca().equalsIgnoreCase(placa)) {
                actual.setMarca(vehiculoActualizado.getMarca());
                actual.setModelo(vehiculoActualizado.getModelo());
                actual.setColor(vehiculoActualizado.getColor());
                actual.setAnio(vehiculoActualizado.getAnio());
                actual.setTipoTransmision(vehiculoActualizado.getTipoTransmision());
                encontrado = true;
            }

            colaTemporal.enqueue(actual);
        }

        while (!colaTemporal.estaVacia()) {
            colaVehiculos.enqueue(colaTemporal.dequeue());
        }

        return encontrado;
    }

    public boolean eliminarVehiculo(String placa) {
        boolean eliminado = false;
        Cola<Vehiculo> colaTemporal = new Cola<>();

        while (!colaVehiculos.estaVacia()) {
            Vehiculo actual = colaVehiculos.dequeue();

            if (actual.getPlaca().equalsIgnoreCase(placa)) {
                eliminado = true;
            } else {
                colaTemporal.enqueue(actual);
            }
        }

        while (!colaTemporal.estaVacia()) {
            colaVehiculos.enqueue(colaTemporal.dequeue());
        }

        return eliminado;
    }
}
