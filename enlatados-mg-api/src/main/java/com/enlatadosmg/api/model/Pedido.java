package com.enlatadosmg.api.model;

import java.time.LocalDateTime;
import java.util.List;

import com.enlatadosmg.api.structures.ListaSimple;

public class Pedido {

    private int numeroPedido;
    private String departamentoOrigen;
    private String departamentoDestino;
    private LocalDateTime fechaHoraInicio;
    private Cliente cliente;
    private Repartidor repartidor;
    private Vehiculo vehiculo;
    private ListaSimple<Caja> cajas;
    private int numeroCajas;
    private String estado;

    public Pedido() {
    }

    public Pedido(int numeroPedido, String departamentoOrigen, String departamentoDestino,
                  LocalDateTime fechaHoraInicio, Cliente cliente, Repartidor repartidor,
                  Vehiculo vehiculo, ListaSimple<Caja> cajas, int numeroCajas, String estado) {
        this.numeroPedido = numeroPedido;
        this.departamentoOrigen = departamentoOrigen;
        this.departamentoDestino = departamentoDestino;
        this.fechaHoraInicio = fechaHoraInicio;
        this.cliente = cliente;
        this.repartidor = repartidor;
        this.vehiculo = vehiculo;
        this.cajas = cajas;
        this.numeroCajas = numeroCajas;
        this.estado = estado;
    }

    public int getNumeroPedido() {
        return numeroPedido;
    }

    public void setNumeroPedido(int numeroPedido) {
        this.numeroPedido = numeroPedido;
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

    public LocalDateTime getFechaHoraInicio() {
        return fechaHoraInicio;
    }

    public void setFechaHoraInicio(LocalDateTime fechaHoraInicio) {
        this.fechaHoraInicio = fechaHoraInicio;
    }

    public Cliente getCliente() {
        return cliente;
    }

    public void setCliente(Cliente cliente) {
        this.cliente = cliente;
    }

    public Repartidor getRepartidor() {
        return repartidor;
    }

    public void setRepartidor(Repartidor repartidor) {
        this.repartidor = repartidor;
    }

    public Vehiculo getVehiculo() {
        return vehiculo;
    }

    public void setVehiculo(Vehiculo vehiculo) {
        this.vehiculo = vehiculo;
    }

    public List<Caja> getCajas() {
        if (cajas == null) {
            return null;
        }

        return cajas.listar();
    }

    public void setCajas(ListaSimple<Caja> cajas) {
        this.cajas = cajas;
    }

    public ListaSimple<Caja> getListaSimpleCajas() {
        return cajas;
    }

    public int getNumeroCajas() {
        return numeroCajas;
    }

    public void setNumeroCajas(int numeroCajas) {
        this.numeroCajas = numeroCajas;
    }

    public String getEstado() {
        return estado;
    }

    public void setEstado(String estado) {
        this.estado = estado;
    }
}
