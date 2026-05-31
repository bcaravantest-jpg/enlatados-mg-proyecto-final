package com.enlatadosmg.api.service;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.enlatadosmg.api.model.Cliente;
import com.enlatadosmg.api.model.Repartidor;
import com.enlatadosmg.api.model.Usuario;
import com.enlatadosmg.api.model.Vehiculo;

@Service
public class CargaCsvService {

    private final UsuarioService usuarioService;
    private final ClienteService clienteService;
    private final RepartidorService repartidorService;
    private final VehiculoService vehiculoService;

    public CargaCsvService(UsuarioService usuarioService,
                           ClienteService clienteService,
                           RepartidorService repartidorService,
                           VehiculoService vehiculoService) {
        this.usuarioService = usuarioService;
        this.clienteService = clienteService;
        this.repartidorService = repartidorService;
        this.vehiculoService = vehiculoService;
    }

    public String cargarUsuarios(MultipartFile archivo) {
        int contador = 0;

        try (BufferedReader br = new BufferedReader(
                new InputStreamReader(archivo.getInputStream(), StandardCharsets.UTF_8))) {

            String linea;
            boolean primeraLinea = true;

            while ((linea = br.readLine()) != null) {
                if (linea.trim().isEmpty()) {
                    continue;
                }

                if (primeraLinea) {
                    primeraLinea = false;

                    if (linea.toLowerCase().contains("id")) {
                        continue;
                    }
                }

                String[] datos = linea.split(";");

                if (datos.length < 4) {
                    continue;
                }

                int id = Integer.parseInt(datos[0].trim());
                String nombre = datos[1].trim();
                String apellido = datos[2].trim();
                String contrasena = datos[3].trim();

                Usuario usuario = new Usuario(id, nombre, apellido, contrasena);
                Usuario creado = usuarioService.crearUsuario(usuario);

                if (creado != null) {
                    contador++;
                }
            }

            return "Usuarios cargados correctamente: " + contador;

        } catch (Exception e) {
            return "Error al cargar usuarios: " + e.getMessage();
        }
    }

    public String cargarClientes(MultipartFile archivo) {
        int contador = 0;

        try (BufferedReader br = new BufferedReader(
                new InputStreamReader(archivo.getInputStream(), StandardCharsets.UTF_8))) {

            String linea;
            boolean primeraLinea = true;

            while ((linea = br.readLine()) != null) {
                if (linea.trim().isEmpty()) {
                    continue;
                }

                if (primeraLinea) {
                    primeraLinea = false;

                    if (linea.toLowerCase().contains("dpi") || linea.toLowerCase().contains("cui")) {
                        continue;
                    }
                }

                String[] datos = linea.split(";");

                if (datos.length < 4) {
                    continue;
                }

                String cui = datos[0].trim();
                String nombre = datos[1].trim();
                String apellido = datos[2].trim();
                String telefono = datos[3].trim();
                String direccion = datos.length >= 5 ? datos[4].trim() : "Sin dirección";

                Cliente clienteExistente = clienteService.buscarCliente(cui);

                if (clienteExistente == null) {
                    Cliente cliente = new Cliente(cui, nombre, apellido, telefono, direccion);
                    clienteService.crearCliente(cliente);
                    contador++;
                }
            }

            return "Clientes cargados correctamente: " + contador;

        } catch (Exception e) {
            return "Error al cargar clientes: " + e.getMessage();
        }
    }

    public String cargarRepartidores(MultipartFile archivo) {
        int contador = 0;

        try (BufferedReader br = new BufferedReader(
                new InputStreamReader(archivo.getInputStream(), StandardCharsets.UTF_8))) {

            String linea;
            boolean primeraLinea = true;

            while ((linea = br.readLine()) != null) {
                if (linea.trim().isEmpty()) {
                    continue;
                }

                if (primeraLinea) {
                    primeraLinea = false;

                    if (linea.toLowerCase().contains("dpi") || linea.toLowerCase().contains("cui")) {
                        continue;
                    }
                }

                String[] datos = linea.split(";");

                if (datos.length < 5) {
                    continue;
                }

                String cui = datos[0].trim();
                String nombre = datos[1].trim();
                String apellido = datos[2].trim();
                String licencia = datos[3].trim();
                String telefono = datos[4].trim();

                Repartidor repartidor = new Repartidor(cui, nombre, apellido, licencia, telefono);
                Repartidor creado = repartidorService.crearRepartidor(repartidor);

                if (creado != null) {
                    contador++;
                }
            }

            return "Repartidores cargados correctamente: " + contador;

        } catch (Exception e) {
            return "Error al cargar repartidores: " + e.getMessage();
        }
    }

    public String cargarVehiculos(MultipartFile archivo) {
        int contador = 0;

        try (BufferedReader br = new BufferedReader(
                new InputStreamReader(archivo.getInputStream(), StandardCharsets.UTF_8))) {

            String linea;
            boolean primeraLinea = true;

            while ((linea = br.readLine()) != null) {
                if (linea.trim().isEmpty()) {
                    continue;
                }

                if (primeraLinea) {
                    primeraLinea = false;

                    if (linea.toLowerCase().contains("placa")) {
                        continue;
                    }
                }

                String[] datos = linea.split(";");

                if (datos.length < 6) {
                    continue;
                }

                String placa = datos[0].trim();
                String marca = datos[1].trim();
                String modelo = datos[2].trim();
                String color = datos[3].trim();
                int anio = Integer.parseInt(datos[4].trim());
                String tipoTransmision = datos[5].trim();

                Vehiculo vehiculo = new Vehiculo(placa, marca, modelo, color, anio, tipoTransmision);
                Vehiculo creado = vehiculoService.crearVehiculo(vehiculo);

                if (creado != null) {
                    contador++;
                }
            }

            return "Vehículos cargados correctamente: " + contador;

        } catch (Exception e) {
            return "Error al cargar vehículos: " + e.getMessage();
        }
    }
}
