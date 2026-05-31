package com.enlatadosmg.api;

import java.util.List;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.http.ResponseEntity;

import com.enlatadosmg.api.dto.LoginRequest;
import com.enlatadosmg.api.dto.LoginResponse;
import com.enlatadosmg.api.model.Usuario;
import com.enlatadosmg.api.service.UsuarioService;

@RestController
public class UsuarioController {

    private final UsuarioService usuarioService;

    public UsuarioController(UsuarioService usuarioService) {
        this.usuarioService = usuarioService;
    }

    @GetMapping("/api/usuarios")
    public List<Usuario> listarUsuarios() {
        return usuarioService.listarUsuarios();
    }

    @GetMapping("/api/usuarios/{id}")
    public Usuario buscarUsuarioPorId(@PathVariable int id) {
        return usuarioService.buscarPorId(id);
    }

    @PostMapping("/api/usuarios")
    public ResponseEntity<?> crearUsuario(@RequestBody Usuario usuario) {
        Usuario usuarioCreado = usuarioService.crearUsuario(usuario);

        if (usuarioCreado == null) {
            return ResponseEntity.badRequest().body("Ya existe un usuario con ese ID.");
        }

        return ResponseEntity.ok(usuarioCreado);
    }

    @PutMapping("/api/usuarios/{id}")
    public Usuario actualizarUsuario(@PathVariable int id, @RequestBody Usuario usuario) {
        return usuarioService.actualizarUsuario(id, usuario);
    }

    @DeleteMapping("/api/usuarios/{id}")
    public String eliminarUsuario(@PathVariable int id) {
        boolean eliminado = usuarioService.eliminarUsuario(id);

        if (eliminado) {
            return "Usuario eliminado correctamente";
        }

        return "No se encontró el usuario con ID: " + id;
    }

    @PostMapping("/api/login")
    public LoginResponse login(@RequestBody LoginRequest loginRequest) {
        Usuario usuarioEncontrado = usuarioService.validarLogin(
                loginRequest.getId(),
                loginRequest.getContrasena()
        );

        if (usuarioEncontrado != null) {
            return new LoginResponse(true, "Inicio de sesión exitoso", usuarioEncontrado);
        }

        return new LoginResponse(false, "ID o contraseña incorrectos", null);
    }
}
