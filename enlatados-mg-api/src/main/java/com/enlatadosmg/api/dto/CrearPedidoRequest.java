package com.enlatadosmg.api.dto;

public class CrearPedidoRequest {

    private String departamentoOrigen;
    private String departamentoDestino;
    private String cuiCliente;
    private int cantidadCajas;

    public CrearPedidoRequest() {
    }

    public CrearPedidoRequest(String departamentoOrigen, String departamentoDestino, String cuiCliente, int cantidadCajas) {
        this.departamentoOrigen = departamentoOrigen;
        this.departamentoDestino = departamentoDestino;
        this.cuiCliente = cuiCliente;
        this.cantidadCajas = cantidadCajas;
    }

    public String getDepartamentoOrigen() {
        return departamentoOrigen;
    }

    public void setDepartamentoOrigen(String departamentoOrigen) {
        this.departamentoOrigen = departamentoOrigen;
    }

    public String getDepartamentoDestino() {
        return departamentoDestino;
    }

    public void setDepartamentoDestino(String departamentoDestino) {
        this.departamentoDestino = departamentoDestino;
    }

    public String getCuiCliente() {
        return cuiCliente;
    }

    public void setCuiCliente(String cuiCliente) {
        this.cuiCliente = cuiCliente;
    }

    public int getCantidadCajas() {
        return cantidadCajas;
    }

    public void setCantidadCajas(int cantidadCajas) {
        this.cantidadCajas = cantidadCajas;
    }
}
