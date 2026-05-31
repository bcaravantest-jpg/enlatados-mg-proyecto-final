package com.enlatadosmg.api.dto;

import com.enlatadosmg.api.model.Usuario;

public class LoginResponse {

    private boolean autenticado;
    private String mensaje;
    private Usuario usuario;

    public LoginResponse() {
    }

    public LoginResponse(boolean autenticado, String mensaje, Usuario usuario) {
        this.autenticado = autenticado;
        this.mensaje = mensaje;
        this.usuario = usuario;
    }

    public boolean isAutenticado() {
        return autenticado;
    }

    public void setAutenticado(boolean autenticado) {
        this.autenticado = autenticado;
    }

    public String getMensaje() {
        return mensaje;
    }

    public void setMensaje(String mensaje) {
        this.mensaje = mensaje;
    }

    public Usuario getUsuario() {
        return usuario;
    }

    public void setUsuario(Usuario usuario) {
        this.usuario = usuario;
    }
}
