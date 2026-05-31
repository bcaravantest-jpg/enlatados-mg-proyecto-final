package com.enlatadosmg.api;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RestController;

import com.enlatadosmg.api.model.Caja;
import com.enlatadosmg.api.service.AlmacenService;

@RestController
public class AlmacenController {

    private final AlmacenService almacenService;

    public AlmacenController(AlmacenService almacenService) {
        this.almacenService = almacenService;
    }

    @PostMapping("/api/almacen/caja")
    public Caja agregarCaja() {
        return almacenService.agregarCaja();
    }

    @PostMapping("/api/almacen/cargar/{cantidad}")
    public List<Caja> cargarCajasIniciales(@PathVariable int cantidad) {
        return almacenService.cargarCajasIniciales(cantidad);
    }

    @GetMapping("/api/almacen")
    public List<Caja> listarCajas() {
        return almacenService.listarCajas();
    }

    @GetMapping("/api/almacen/cima")
    public Caja verUltimaCaja() {
        return almacenService.verUltimaCaja();
    }

    @DeleteMapping("/api/almacen/pop")
    public Caja extraerCaja() {
        return almacenService.extraerCaja();
    }

    @GetMapping("/api/almacen/cantidad")
    public int obtenerCantidadCajas() {
        return almacenService.obtenerCantidadCajas();
    }
}
