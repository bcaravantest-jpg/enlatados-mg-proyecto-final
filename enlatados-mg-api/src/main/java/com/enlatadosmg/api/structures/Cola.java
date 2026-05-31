package com.enlatadosmg.api.structures;

import java.util.ArrayList;
import java.util.List;

public class Cola<T> {

    private Nodo<T> frente;
    private Nodo<T> fin;
    private int tamanio;

    public Cola() {
        this.frente = null;
        this.fin = null;
        this.tamanio = 0;
    }

    public void enqueue(T dato) {
        Nodo<T> nuevoNodo = new Nodo<>(dato);

        if (estaVacia()) {
            frente = nuevoNodo;
            fin = nuevoNodo;
        } else {
            fin.setSiguiente(nuevoNodo);
            fin = nuevoNodo;
        }

        tamanio++;
    }

    public T dequeue() {
        if (estaVacia()) {
            return null;
        }

        T datoExtraido = frente.getDato();
        frente = frente.getSiguiente();

        if (frente == null) {
            fin = null;
        }

        tamanio--;
        return datoExtraido;
    }

    public T peek() {
        if (estaVacia()) {
            return null;
        }

        return frente.getDato();
    }

    public boolean estaVacia() {
        return frente == null;
    }

    public int getTamanio() {
        return tamanio;
    }

    public List<T> listar() {
        List<T> datos = new ArrayList<>();
        Nodo<T> actual = frente;

        while (actual != null) {
            datos.add(actual.getDato());
            actual = actual.getSiguiente();
        }

        return datos;
    }

    public Nodo<T> getFrente() {
        return frente;
    }

    public Nodo<T> getFin() {
        return fin;
    }
}
