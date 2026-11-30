import { obtenerBD } from '../database/database';

export const obtenerTodosUsuarios = async () => {
  const db = await obtenerBD();
  return await db.getAllAsync('SELECT * FROM usuarios ORDER BY id DESC;');
};

export const insertarUsuario = async (nombre, edad) => {
  const db = await obtenerBD();
  const resultado = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?);',
    [nombre, edad]
  );
  return resultado.lastInsertRowId;
};

export const actualizarUsuarioBD = async (id, nombre, edad) => {
  const db = await obtenerBD();
  await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?;',
    [nombre, edad, id]
  );
};

export const eliminarUsuarioBD = async (id) => {
  const db = await obtenerBD();
  await db.runAsync(
    'DELETE FROM usuarios WHERE id = ?;',
    [id]
  );
};