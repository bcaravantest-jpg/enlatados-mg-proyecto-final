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

import com.enlatadosmg.api.model.Repartidor;
import com.enlatadosmg.api.service.RepartidorService;

@RestController
public class RepartidorController {

    private final RepartidorService repartidorService;

    public RepartidorController(RepartidorService repartidorService) {
        this.repartidorService = repartidorService;
    }

    @GetMapping("/api/repartidores")
    public List<Repartidor> listarRepartidores() {
        return repartidorService.listarRepartidores();
    }

    @GetMapping("/api/repartidores/{cui}")
    public ResponseEntity<?> buscarRepartidor(@PathVariable String cui) {
        Repartidor repartidor = repartidorService.buscarPorCui(cui);

        if (repartidor == null) {
            return ResponseEntity.badRequest().body("No se encontró repartidor con CUI: " + cui);
        }

        return ResponseEntity.ok(repartidor);
    }

    @GetMapping("/api/repartidores/siguiente")
    public Repartidor verSiguienteRepartidor() {
        return repartidorService.verSiguienteRepartidor();
    }

    @GetMapping("/api/repartidores/cantidad")
    public int obtenerCantidadRepartidores() {
        return repartidorService.obtenerCantidadRepartidores();
    }

    @PostMapping("/api/repartidores")
    public ResponseEntity<?> crearRepartidor(@RequestBody Repartidor repartidor) {
        Repartidor repartidorCreado = repartidorService.crearRepartidor(repartidor);

        if (repartidorCreado == null) {
            return ResponseEntity.badRequest().body("Ya existe un repartidor con ese CUI.");
        }

        return ResponseEntity.ok(repartidorCreado);
    }

    @PutMapping("/api/repartidores/{cui}")
    public ResponseEntity<?> actualizarRepartidor(@PathVariable String cui, @RequestBody Repartidor repartidor) {
        boolean actualizado = repartidorService.actualizarRepartidor(cui, repartidor);

        if (actualizado) {
            return ResponseEntity.ok("Repartidor actualizado correctamente");
        }

        return ResponseEntity.badRequest().body("No se encontró el repartidor con CUI: " + cui);
    }

    @DeleteMapping("/api/repartidores/{cui}")
    public ResponseEntity<?> eliminarRepartidor(@PathVariable String cui) {
        boolean eliminado = repartidorService.eliminarRepartidor(cui);

        if (eliminado) {
            return ResponseEntity.ok("Repartidor eliminado correctamente");
        }

        return ResponseEntity.badRequest().body("No se encontró el repartidor con CUI: " + cui);
    }

    @DeleteMapping("/api/repartidores/asignar")
    public Repartidor asignarRepartidor() {
        return repartidorService.asignarRepartidor();
    }

    @PostMapping("/api/repartidores/devolver")
    public String devolverRepartidor(@RequestBody Repartidor repartidor) {
        repartidorService.devolverRepartidor(repartidor);
        return "Repartidor devuelto a la cola correctamente";
    }
}
