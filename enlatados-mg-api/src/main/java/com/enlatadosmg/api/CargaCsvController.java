package com.enlatadosmg.api;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.enlatadosmg.api.service.CargaCsvService;

@RestController
public class CargaCsvController {

    private final CargaCsvService cargaCsvService;

    public CargaCsvController(CargaCsvService cargaCsvService) {
        this.cargaCsvService = cargaCsvService;
    }

    @PostMapping("/api/carga/usuarios")
    public String cargarUsuarios(@RequestParam("archivo") MultipartFile archivo) {
        return cargaCsvService.cargarUsuarios(archivo);
    }

    @PostMapping("/api/carga/clientes")
    public String cargarClientes(@RequestParam("archivo") MultipartFile archivo) {
        return cargaCsvService.cargarClientes(archivo);
    }

    @PostMapping("/api/carga/repartidores")
    public String cargarRepartidores(@RequestParam("archivo") MultipartFile archivo) {
        return cargaCsvService.cargarRepartidores(archivo);
    }

    @PostMapping("/api/carga/vehiculos")
    public String cargarVehiculos(@RequestParam("archivo") MultipartFile archivo) {
        return cargaCsvService.cargarVehiculos(archivo);
    }
}
