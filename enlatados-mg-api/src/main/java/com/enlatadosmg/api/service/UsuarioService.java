package com.enlatadosmg.api.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.enlatadosmg.api.model.Usuario;
import com.enlatadosmg.api.structures.ListaEnlazada;

@Service
public class UsuarioService {

    private final ListaEnlazada<Usuario> usuarios = new ListaEnlazada<>();

    public UsuarioService() {
        usuarios.agregar(new Usuario(1, "Admin", "Principal", "1234"));
        usuarios.agregar(new Usuario(2, "Bryan", "Caravantes", "abcd"));
    }

    public Usuario crearUsuario(Usuario usuario) {
        Usuario usuarioExistente = buscarPorId(usuario.getId());

        if (usuarioExistente != null) {
            return null;
        }

        usuarios.agregar(usuario);
        return usuario;
    }

    public List<Usuario> listarUsuarios() {
        return usuarios.listar();
    }

    public Usuario buscarPorId(int id) {
        for (Usuario usuario : usuarios.listar()) {
            if (usuario.getId() == id) {
                return usuario;
            }
        }

        return null;
    }

    public Usuario actualizarUsuario(int id, Usuario usuarioActualizado) {
        Usuario usuarioExistente = buscarPorId(id);

        if (usuarioExistente == null) {
            return null;
        }

        usuarioExistente.setNombre(usuarioActualizado.getNombre());
        usuarioExistente.setApellidos(usuarioActualizado.getApellidos());
        usuarioExistente.setContrasena(usuarioActualizado.getContrasena());

        return usuarioExistente;
    }

    public boolean eliminarUsuario(int id) {
        return usuarios.eliminarSi(usuario -> usuario.getId() == id);
    }

    public Usuario validarLogin(int id, String contrasena) {
        for (Usuario usuario : usuarios.listar()) {
            if (usuario.getId() == id && usuario.getContrasena().equals(contrasena)) {
                return usuario;
            }
        }

        return null;
    }
}