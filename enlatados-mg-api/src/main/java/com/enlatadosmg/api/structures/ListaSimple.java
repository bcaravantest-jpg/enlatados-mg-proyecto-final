package com.enlatadosmg.api.structures;

import java.util.ArrayList;
import java.util.List;

public class ListaSimple<T> {

    private Nodo<T> cabeza;
    private int tamanio;

    public ListaSimple() {
        this.cabeza = null;
        this.tamanio = 0;
    }

    public void agregar(T dato) {
        Nodo<T> nuevoNodo = new Nodo<>(dato);

        if (cabeza == null) {
            cabeza = nuevoNodo;
        } else {
            Nodo<T> actual = cabeza;

            while (actual.getSiguiente() != null) {
                actual = actual.getSiguiente();
            }

            actual.setSiguiente(nuevoNodo);
        }

        tamanio++;
    }

    public List<T> listar() {
        List<T> datos = new ArrayList<>();
        Nodo<T> actual = cabeza;

        while (actual != null) {
            datos.add(actual.getDato());
            actual = actual.getSiguiente();
        }

        return datos;
    }

    public boolean estaVacia() {
        return cabeza == null;
    }

    public int getTamanio() {
        return tamanio;
    }

    public Nodo<T> getCabeza() {
        return cabeza;
    }
}
