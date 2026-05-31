package com.enlatadosmg.api;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RestController;

import com.enlatadosmg.api.model.Cliente;
import com.enlatadosmg.api.service.ClienteService;

@RestController
public class ClienteController {

    private final ClienteService clienteService;

    public ClienteController(ClienteService clienteService) {
        this.clienteService = clienteService;
    }

    @GetMapping("/api/clientes")
    public List<Cliente> listarClientes() {
        return clienteService.listarClientes();
    }

    @GetMapping("/api/clientes/{cui}")
    public ResponseEntity<?> buscarCliente(@PathVariable String cui) {
        Cliente cliente = clienteService.buscarCliente(cui);

        if (cliente == null) {
            return ResponseEntity.badRequest().body("No se encontró cliente con CUI: " + cui);
        }

        return ResponseEntity.ok(cliente);
    }

    @PostMapping("/api/clientes")
    public ResponseEntity<?> crearCliente(@RequestBody Cliente cliente) {
        Cliente clienteCreado = clienteService.crearCliente(cliente);

        if (clienteCreado == null) {
            return ResponseEntity.badRequest().body("Ya existe un cliente con ese CUI.");
        }

        return ResponseEntity.ok(clienteCreado);
    }

    @PutMapping("/api/clientes/{cui}")
    public ResponseEntity<?> actualizarCliente(@PathVariable String cui, @RequestBody Cliente cliente) {
        boolean actualizado = clienteService.actualizarCliente(cui, cliente);

        if (actualizado) {
            return ResponseEntity.ok("Cliente actualizado correctamente");
        }

        return ResponseEntity.badRequest().body("No se encontró el cliente con CUI: " + cui);
    }

    @DeleteMapping("/api/clientes/{cui}")
    public ResponseEntity<?> eliminarCliente(@PathVariable String cui) {
        boolean eliminado = clienteService.eliminarCliente(cui);

        if (eliminado) {
            return ResponseEntity.ok("Cliente eliminado correctamente");
        }

        return ResponseEntity.badRequest().body("No se encontró el cliente con CUI: " + cui);
    }
}
