package com.enlatadosmg.api.structures;

import java.util.ArrayList;
import java.util.List;

public class Pila<T> {

    private Nodo<T> cima;
    private int tamanio;

    public Pila() {
        this.cima = null;
        this.tamanio = 0;
    }

    public void push(T dato) {
        Nodo<T> nuevoNodo = new Nodo<>(dato);
        nuevoNodo.setSiguiente(cima);
        cima = nuevoNodo;
        tamanio++;
    }

    public T pop() {
        if (estaVacia()) {
            return null;
        }

        T datoExtraido = cima.getDato();
        cima = cima.getSiguiente();
        tamanio--;

        return datoExtraido;
    }

    public T peek() {
        if (estaVacia()) {
            return null;
        }

        return cima.getDato();
    }

    public boolean estaVacia() {
        return cima == null;
    }

    public int getTamanio() {
        return tamanio;
    }

    public List<T> listar() {
        List<T> datos = new ArrayList<>();
        Nodo<T> actual = cima;

        while (actual != null) {
            datos.add(actual.getDato());
            actual = actual.getSiguiente();
        }

        return datos;
    }

    public Nodo<T> getCima() {
        return cima;
    }
}