package com.enlatadosmg.api.dto;

public class ResumenSistemaResponse {

    private int totalUsuarios;
    private int totalCajasAlmacen;
    private int totalClientes;
    private int totalRepartidores;
    private int totalVehiculos;
    private int totalPedidos;

    public ResumenSistemaResponse() {
    }

    public ResumenSistemaResponse(int totalUsuarios, int totalCajasAlmacen, int totalClientes,
                                  int totalRepartidores, int totalVehiculos, int totalPedidos) {
        this.totalUsuarios = totalUsuarios;
        this.totalCajasAlmacen = totalCajasAlmacen;
        this.totalClientes = totalClientes;
        this.totalRepartidores = totalRepartidores;
        this.totalVehiculos = totalVehiculos;
        this.totalPedidos = totalPedidos;
    }

    public int getTotalUsuarios() {
        return totalUsuarios;
    }

    public void setTotalUsuarios(int totalUsuarios) {
        this.totalUsuarios = totalUsuarios;
    }

    public int getTotalCajasAlmacen() {
        return totalCajasAlmacen;
    }

    public void setTotalCajasAlmacen(int totalCajasAlmacen) {
        this.totalCajasAlmacen = totalCajasAlmacen;
    }

    public int getTotalClientes() {
        return totalClientes;
    }

    public void setTotalClientes(int totalClientes) {
        this.totalClientes = totalClientes;
    }

    public int getTotalRepartidores() {
        return totalRepartidores;
    }

    public void setTotalRepartidores(int totalRepartidores) {
        this.totalRepartidores = totalRepartidores;
    }

    public int getTotalVehiculos() {
        return totalVehiculos;
    }

    public void setTotalVehiculos(int totalVehiculos) {
        this.totalVehiculos = totalVehiculos;
    }

    public int getTotalPedidos() {
        return totalPedidos;
    }

    public void setTotalPedidos(int totalPedidos) {
        this.totalPedidos = totalPedidos;
    }
}
