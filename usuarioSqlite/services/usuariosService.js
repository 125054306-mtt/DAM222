import {obtenerTodosUsuarios,insertarUsuario,actualizarUsuarioBD,eliminarUsuarioBD,} from '../repositories/usuariosRepository';

export const listarUsuarios = async () => {
  return await obtenerTodosUsuarios();
};

export const crearUsuario = async (nombre, edad) => {
  if (!nombre || nombre.trim() === '') {
    throw new Error('El nombre no puede estar vacío.');
  }

  const edadNumero = parseInt(edad, 10);
  if (isNaN(edadNumero) || edadNumero <= 0 || edadNumero > 100) {
    throw new Error('Ingresa una edad válida.');
  }

  return await insertarUsuario(nombre.trim(), edadNumero);
};

export const editarUsuario = async (id, nombre, edad) => {
  if (!id) {
    throw new Error('ID de usuario no válido.');
  }

  if (!nombre || nombre.trim() === '') {
    throw new Error('El nombre no puede estar vacío.');
  }

  const edadNumero = parseInt(edad, 10);
  if (isNaN(edadNumero) || edadNumero <= 0 || edadNumero > 100) {
    throw new Error('Ingresa una edad válida.');
  }

  await actualizarUsuarioBD(Number(id), nombre.trim(), edadNumero);
};

export const borrarUsuario = async (id) => {
  if (!id) {
    throw new Error('ID de usuario no válido.');
  }

  await eliminarUsuarioBD(Number(id));
};