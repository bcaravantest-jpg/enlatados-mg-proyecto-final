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

import com.enlatadosmg.api.model.Vehiculo;
import com.enlatadosmg.api.service.VehiculoService;

@RestController
public class VehiculoController {

    private final VehiculoService vehiculoService;

    public VehiculoController(VehiculoService vehiculoService) {
        this.vehiculoService = vehiculoService;
    }

    @GetMapping("/api/vehiculos")
    public List<Vehiculo> listarVehiculos() {
        return vehiculoService.listarVehiculos();
    }

    @GetMapping("/api/vehiculos/{placa}")
    public ResponseEntity<?> buscarVehiculo(@PathVariable String placa) {
        Vehiculo vehiculo = vehiculoService.buscarPorPlaca(placa);

        if (vehiculo == null) {
            return ResponseEntity.badRequest().body("No se encontró vehículo con placa: " + placa);
        }

        return ResponseEntity.ok(vehiculo);
    }

    @GetMapping("/api/vehiculos/siguiente")
    public Vehiculo verSiguienteVehiculo() {
        return vehiculoService.verSiguienteVehiculo();
    }

    @GetMapping("/api/vehiculos/cantidad")
    public int obtenerCantidadVehiculos() {
        return vehiculoService.obtenerCantidadVehiculos();
    }

    @PostMapping("/api/vehiculos")
    public ResponseEntity<?> crearVehiculo(@RequestBody Vehiculo vehiculo) {
        Vehiculo vehiculoCreado = vehiculoService.crearVehiculo(vehiculo);

        if (vehiculoCreado == null) {
            return ResponseEntity.badRequest().body("Ya existe un vehículo con esa placa.");
        }

        return ResponseEntity.ok(vehiculoCreado);
    }

    @PutMapping("/api/vehiculos/{placa}")
    public ResponseEntity<?> actualizarVehiculo(@PathVariable String placa, @RequestBody Vehiculo vehiculo) {
        boolean actualizado = vehiculoService.actualizarVehiculo(placa, vehiculo);

        if (actualizado) {
            return ResponseEntity.ok("Vehículo actualizado correctamente");
        }

        return ResponseEntity.badRequest().body("No se encontró el vehículo con placa: " + placa);
    }

    @DeleteMapping("/api/vehiculos/{placa}")
    public ResponseEntity<?> eliminarVehiculo(@PathVariable String placa) {
        boolean eliminado = vehiculoService.eliminarVehiculo(placa);

        if (eliminado) {
            return ResponseEntity.ok("Vehículo eliminado correctamente");
        }

        return ResponseEntity.badRequest().body("No se encontró el vehículo con placa: " + placa);
    }

    @DeleteMapping("/api/vehiculos/asignar")
    public Vehiculo asignarVehiculo() {
        return vehiculoService.asignarVehiculo();
    }

    @PostMapping("/api/vehiculos/devolver")
    public String devolverVehiculo(@RequestBody Vehiculo vehiculo) {
        vehiculoService.devolverVehiculo(vehiculo);
        return "Vehículo devuelto a la cola correctamente";
    }
}
