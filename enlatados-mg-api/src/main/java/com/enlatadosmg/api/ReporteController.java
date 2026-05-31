package com.enlatadosmg.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.enlatadosmg.api.service.ReporteService;

@RestController
public class ReporteController {

    private final ReporteService reporteService;

    public ReporteController(ReporteService reporteService) {
        this.reporteService = reporteService;
    }

    @GetMapping("/api/reportes/usuarios")
    public String reporteUsuarios() {
        return reporteService.generarReporteUsuarios();
    }

    @GetMapping("/api/reportes/almacen")
    public String reporteAlmacen() {
        return reporteService.generarReporteAlmacen();
    }

    @GetMapping("/api/reportes/clientes")
    public String reporteClientes() {
        return reporteService.generarReporteClientes();
    }

    @GetMapping("/api/reportes/repartidores")
    public String reporteRepartidores() {
        return reporteService.generarReporteRepartidores();
    }

    @GetMapping("/api/reportes/vehiculos")
    public String reporteVehiculos() {
        return reporteService.generarReporteVehiculos();
    }

    @GetMapping("/api/reportes/pedidos")
    public String reportePedidos() {
        return reporteService.generarReportePedidos();
    }
}
