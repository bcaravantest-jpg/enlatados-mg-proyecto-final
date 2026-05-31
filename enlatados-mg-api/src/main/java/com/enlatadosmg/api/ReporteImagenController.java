package com.enlatadosmg.api;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;

import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ReporteImagenController {

    private static final String RUTA_REPORTES = "C:\\EnlatadosMG_Reportes\\";

    @GetMapping(value = "/api/reportes/ver/{nombre}", produces = MediaType.IMAGE_PNG_VALUE)
    public byte[] verReporte(@PathVariable String nombre) throws IOException {
        File archivo = new File(RUTA_REPORTES + nombre + ".png");

        if (!archivo.exists()) {
            throw new RuntimeException("El reporte no existe. Primero debe generarse.");
        }

        return Files.readAllBytes(archivo.toPath());
    }
}
