package com.enlatadosmg.api.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.enlatadosmg.api.model.Cliente;
import com.enlatadosmg.api.structures.ArbolAVLClientes;

@Service
public class ClienteService {

    private final ArbolAVLClientes arbolClientes = new ArbolAVLClientes();

    public ClienteService() {
        arbolClientes.insertar(new Cliente("400", "Luis", "Gomez", "55550001", "Guatemala"));
        arbolClientes.insertar(new Cliente("200", "Ana", "Lopez", "55550002", "Escuintla"));
        arbolClientes.insertar(new Cliente("600", "Carlos", "Perez", "55550003", "Quetzaltenango"));
        arbolClientes.insertar(new Cliente("100", "Maria", "Rodriguez", "55550004", "Petén"));
        arbolClientes.insertar(new Cliente("300", "Jose", "Ramirez", "55550005", "Jalapa"));
    }

    public Cliente crearCliente(Cliente cliente) {
        Cliente clienteExistente = buscarCliente(cliente.getCui());

        if (clienteExistente != null) {
            return null;
        }

        arbolClientes.insertar(cliente);
        return cliente;
    }

    public List<Cliente> listarClientes() {
        return arbolClientes.listarEnOrden();
    }

    public Cliente buscarCliente(String cui) {
        return arbolClientes.buscar(cui);
    }

    public boolean actualizarCliente(String cui, Cliente clienteActualizado) {
        return arbolClientes.actualizar(cui, clienteActualizado);
    }

    public boolean eliminarCliente(String cui) {
        return arbolClientes.eliminar(cui);
    }
}
