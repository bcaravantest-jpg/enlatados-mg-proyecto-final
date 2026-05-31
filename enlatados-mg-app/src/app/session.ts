export type UsuarioSesion = {
  id: number;
  nombre: string;
  apellidos: string;
  contrasena: string;
};

let usuarioActual: UsuarioSesion | null = null;

export const setUsuarioSesion = (usuario: UsuarioSesion) => {
  usuarioActual = usuario;
};

export const getUsuarioSesion = () => {
  return usuarioActual;
};

export const cerrarSesion = () => {
  usuarioActual = null;
};