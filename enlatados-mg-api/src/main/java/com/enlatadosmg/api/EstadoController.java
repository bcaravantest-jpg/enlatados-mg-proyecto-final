package com.enlatadosmg.api;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class EstadoController {

    @GetMapping("/api/estado")
    public String estadoApi() {
        return "API Enlatados MG funcionando correctamente";
    }
}
