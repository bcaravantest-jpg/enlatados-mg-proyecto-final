package com.enlatadosmg.api.structures;

import java.util.ArrayList;
import java.util.List;

import com.enlatadosmg.api.model.Cliente;

public class ArbolAVLClientes {

    private NodoAVL raiz;

    public ArbolAVLClientes() {
        this.raiz = null;
    }

    public void insertar(Cliente cliente) {
        raiz = insertarRecursivo(raiz, cliente);
    }

    private NodoAVL insertarRecursivo(NodoAVL nodo, Cliente cliente) {
        if (nodo == null) {
            return new NodoAVL(cliente);
        }

        long cuiNuevo = Long.parseLong(cliente.getCui());
        long cuiActual = Long.parseLong(nodo.getCliente().getCui());

        if (cuiNuevo < cuiActual) {
            nodo.setIzquierdo(insertarRecursivo(nodo.getIzquierdo(), cliente));
        } else if (cuiNuevo > cuiActual) {
            nodo.setDerecho(insertarRecursivo(nodo.getDerecho(), cliente));
        } else {
            nodo.setCliente(cliente);
            return nodo;
        }

        nodo.setAltura(1 + Math.max(altura(nodo.getIzquierdo()), altura(nodo.getDerecho())));

        int balance = obtenerBalance(nodo);

        if (balance > 1 && cuiNuevo < Long.parseLong(nodo.getIzquierdo().getCliente().getCui())) {
            return rotacionDerecha(nodo);
        }

        if (balance < -1 && cuiNuevo > Long.parseLong(nodo.getDerecho().getCliente().getCui())) {
            return rotacionIzquierda(nodo);
        }

        if (balance > 1 && cuiNuevo > Long.parseLong(nodo.getIzquierdo().getCliente().getCui())) {
            nodo.setIzquierdo(rotacionIzquierda(nodo.getIzquierdo()));
            return rotacionDerecha(nodo);
        }

        if (balance < -1 && cuiNuevo < Long.parseLong(nodo.getDerecho().getCliente().getCui())) {
            nodo.setDerecho(rotacionDerecha(nodo.getDerecho()));
            return rotacionIzquierda(nodo);
        }

        return nodo;
    }

    public Cliente buscar(String cui) {
        NodoAVL encontrado = buscarRecursivo(raiz, cui);
        return encontrado != null ? encontrado.getCliente() : null;
    }

    private NodoAVL buscarRecursivo(NodoAVL nodo, String cui) {
        if (nodo == null) {
            return null;
        }

        long cuiBuscado = Long.parseLong(cui);
        long cuiActual = Long.parseLong(nodo.getCliente().getCui());

        if (cuiBuscado == cuiActual) {
            return nodo;
        }

        if (cuiBuscado < cuiActual) {
            return buscarRecursivo(nodo.getIzquierdo(), cui);
        }

        return buscarRecursivo(nodo.getDerecho(), cui);
    }

    public boolean actualizar(String cui, Cliente clienteActualizado) {
        Cliente clienteExistente = buscar(cui);

        if (clienteExistente == null) {
            return false;
        }

        clienteExistente.setNombre(clienteActualizado.getNombre());
        clienteExistente.setApellidos(clienteActualizado.getApellidos());
        clienteExistente.setTelefono(clienteActualizado.getTelefono());
        clienteExistente.setDireccion(clienteActualizado.getDireccion());

        return true;
    }

    public boolean eliminar(String cui) {
        if (buscar(cui) == null) {
            return false;
        }

        raiz = eliminarRecursivo(raiz, cui);
        return true;
    }

    private NodoAVL eliminarRecursivo(NodoAVL nodo, String cui) {
        if (nodo == null) {
            return null;
        }

        long cuiEliminar = Long.parseLong(cui);
        long cuiActual = Long.parseLong(nodo.getCliente().getCui());

        if (cuiEliminar < cuiActual) {
            nodo.setIzquierdo(eliminarRecursivo(nodo.getIzquierdo(), cui));
        } else if (cuiEliminar > cuiActual) {
            nodo.setDerecho(eliminarRecursivo(nodo.getDerecho(), cui));
        } else {
            if (nodo.getIzquierdo() == null || nodo.getDerecho() == null) {
                NodoAVL temp = nodo.getIzquierdo() != null ? nodo.getIzquierdo() : nodo.getDerecho();

                if (temp == null) {
                    nodo = null;
                } else {
                    nodo = temp;
                }
            } else {
                NodoAVL temp = nodoMinimo(nodo.getDerecho());
                nodo.setCliente(temp.getCliente());
                nodo.setDerecho(eliminarRecursivo(nodo.getDerecho(), temp.getCliente().getCui()));
            }
        }

        if (nodo == null) {
            return null;
        }

        nodo.setAltura(1 + Math.max(altura(nodo.getIzquierdo()), altura(nodo.getDerecho())));

        int balance = obtenerBalance(nodo);

        if (balance > 1 && obtenerBalance(nodo.getIzquierdo()) >= 0) {
            return rotacionDerecha(nodo);
        }

        if (balance > 1 && obtenerBalance(nodo.getIzquierdo()) < 0) {
            nodo.setIzquierdo(rotacionIzquierda(nodo.getIzquierdo()));
            return rotacionDerecha(nodo);
        }

        if (balance < -1 && obtenerBalance(nodo.getDerecho()) <= 0) {
            return rotacionIzquierda(nodo);
        }

        if (balance < -1 && obtenerBalance(nodo.getDerecho()) > 0) {
            nodo.setDerecho(rotacionDerecha(nodo.getDerecho()));
            return rotacionIzquierda(nodo);
        }

        return nodo;
    }

    private NodoAVL nodoMinimo(NodoAVL nodo) {
        NodoAVL actual = nodo;

        while (actual.getIzquierdo() != null) {
            actual = actual.getIzquierdo();
        }

        return actual;
    }

    public List<Cliente> listarEnOrden() {
        List<Cliente> clientes = new ArrayList<>();
        recorrerEnOrden(raiz, clientes);
        return clientes;
    }

    private void recorrerEnOrden(NodoAVL nodo, List<Cliente> clientes) {
        if (nodo != null) {
            recorrerEnOrden(nodo.getIzquierdo(), clientes);
            clientes.add(nodo.getCliente());
            recorrerEnOrden(nodo.getDerecho(), clientes);
        }
    }

    private int altura(NodoAVL nodo) {
        return nodo == null ? 0 : nodo.getAltura();
    }

    private int obtenerBalance(NodoAVL nodo) {
        return nodo == null ? 0 : altura(nodo.getIzquierdo()) - altura(nodo.getDerecho());
    }

    private NodoAVL rotacionDerecha(NodoAVL y) {
        NodoAVL x = y.getIzquierdo();
        NodoAVL temp = x.getDerecho();

        x.setDerecho(y);
        y.setIzquierdo(temp);

        y.setAltura(Math.max(altura(y.getIzquierdo()), altura(y.getDerecho())) + 1);
        x.setAltura(Math.max(altura(x.getIzquierdo()), altura(x.getDerecho())) + 1);

        return x;
    }

    private NodoAVL rotacionIzquierda(NodoAVL x) {
        NodoAVL y = x.getDerecho();
        NodoAVL temp = y.getIzquierdo();

        y.setIzquierdo(x);
        x.setDerecho(temp);

        x.setAltura(Math.max(altura(x.getIzquierdo()), altura(x.getDerecho())) + 1);
        y.setAltura(Math.max(altura(y.getIzquierdo()), altura(y.getDerecho())) + 1);

        return y;
    }

    public NodoAVL getRaiz() {
        return raiz;
    }
}
