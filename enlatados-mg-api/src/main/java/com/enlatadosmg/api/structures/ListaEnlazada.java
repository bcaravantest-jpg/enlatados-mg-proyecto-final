package com.enlatadosmg.api.structures;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Predicate;

public class ListaEnlazada<T> {

    private Nodo<T> cabeza;
    private int tamanio;

    public ListaEnlazada() {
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

    public T buscarPorIndice(int indice) {
        if (indice < 0 || indice >= tamanio) {
            return null;
        }

        Nodo<T> actual = cabeza;
        int contador = 0;

        while (actual != null) {
            if (contador == indice) {
                return actual.getDato();
            }

            actual = actual.getSiguiente();
            contador++;
        }

        return null;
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
    
    public boolean eliminarSi(Predicate<T> condicion) {
        if (cabeza == null) {
            return false;
        }

        if (condicion.test(cabeza.getDato())) {
            cabeza = cabeza.getSiguiente();
            tamanio--;
            return true;
        }

        Nodo<T> actual = cabeza;

        while (actual.getSiguiente() != null) {
            if (condicion.test(actual.getSiguiente().getDato())) {
                actual.setSiguiente(actual.getSiguiente().getSiguiente());
                tamanio--;
                return true;
            }

            actual = actual.getSiguiente();
        }

        return false;
    }
}