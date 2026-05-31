package com.enlatadosmg.api.service;

import static org.junit.jupiter.api.Assertions.*;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import com.enlatadosmg.api.model.Usuario;

class UsuarioServiceTest {

    private UsuarioService usuarioService;

    @BeforeEach
    void setUp() {
        usuarioService = new UsuarioService();
    }

    @Test
    void debeListarUsuariosIniciales() {
        assertEquals(2, usuarioService.listarUsuarios().size());
    }

    @Test
    void debeCrearUsuarioNuevo() {
        Usuario usuario = new Usuario(3, "Miguel", "Cardenas", "12345");

        Usuario creado = usuarioService.crearUsuario(usuario);

        assertNotNull(creado);
        assertEquals(3, creado.getId());
        assertEquals("Miguel", creado.getNombre());
        assertEquals(3, usuarioService.listarUsuarios().size());
    }

    @Test
    void noDebeCrearUsuarioConIdDuplicado() {
        Usuario usuarioDuplicado = new Usuario(1, "Otro", "Usuario", "9999");

        Usuario creado = usuarioService.crearUsuario(usuarioDuplicado);

        assertNull(creado);
        assertEquals(2, usuarioService.listarUsuarios().size());
    }

    @Test
    void debeBuscarUsuarioPorId() {
        Usuario usuario = usuarioService.buscarPorId(1);

        assertNotNull(usuario);
        assertEquals(1, usuario.getId());
        assertEquals("Admin", usuario.getNombre());
    }

    @Test
    void debeRetornarNullSiUsuarioNoExiste() {
        Usuario usuario = usuarioService.buscarPorId(999);

        assertNull(usuario);
    }

    @Test
    void debeActualizarUsuarioExistente() {
        Usuario usuarioActualizado = new Usuario(1, "AdminEditado", "PrincipalEditado", "4321");

        Usuario actualizado = usuarioService.actualizarUsuario(1, usuarioActualizado);

        assertNotNull(actualizado);
        assertEquals("AdminEditado", actualizado.getNombre());
        assertEquals("PrincipalEditado", actualizado.getApellidos());
        assertEquals("4321", actualizado.getContrasena());
    }

    @Test
    void debeRetornarNullAlActualizarUsuarioInexistente() {
        Usuario usuarioActualizado = new Usuario(999, "No", "Existe", "0000");

        Usuario actualizado = usuarioService.actualizarUsuario(999, usuarioActualizado);

        assertNull(actualizado);
    }

    @Test
    void debeEliminarUsuarioExistente() {
        boolean eliminado = usuarioService.eliminarUsuario(1);

        assertTrue(eliminado);
        assertNull(usuarioService.buscarPorId(1));
        assertEquals(1, usuarioService.listarUsuarios().size());
    }

    @Test
    void noDebeEliminarUsuarioInexistente() {
        boolean eliminado = usuarioService.eliminarUsuario(999);

        assertFalse(eliminado);
        assertEquals(2, usuarioService.listarUsuarios().size());
    }

    @Test
    void debeValidarLoginCorrecto() {
        Usuario usuario = usuarioService.validarLogin(1, "1234");

        assertNotNull(usuario);
        assertEquals(1, usuario.getId());
        assertEquals("Admin", usuario.getNombre());
    }

    @Test
    void noDebeValidarLoginConContrasenaIncorrecta() {
        Usuario usuario = usuarioService.validarLogin(1, "incorrecta");

        assertNull(usuario);
    }

    @Test
    void noDebeValidarLoginConUsuarioInexistente() {
        Usuario usuario = usuarioService.validarLogin(999, "1234");

        assertNull(usuario);
    }
}