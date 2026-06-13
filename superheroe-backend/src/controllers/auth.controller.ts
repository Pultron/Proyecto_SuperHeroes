import { Request, Response } from 'express';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import knex from '../database';

// Interfaz para la solicitud que pasa por el middleware de autenticación
interface AuthRequest extends Request {
  userId?: number;
}

// Interfaz para el usuario
interface User {
  id: number;
  nombre: string;
  email: string;
  password: string;
  role: string;
}

// Registrar un nuevo usuario
export const register = async (req: Request, res: Response) => {
  try {
    const { nombre, email, password } = req.body;

    // Validar que todos los campos requeridos estén presentes
    if (!nombre || !email || !password) {
      return res.status(400).json({ error: 'Nombre, email y contraseña son requeridos' });
    }

    // Verificar si el email ya existe
    const existingUser = await knex<User>('users')
      .where('email', email)
      .first();

    if (existingUser) {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }

    // Hashear la contraseña
    const hashedPassword = await bcryptjs.hash(password, 10);

    // Crear el usuario en la base de datos
    const [newUser] = await knex<User>('users').insert({
      nombre,
      email,
      password: hashedPassword,
      role: 'user',
    }).returning('id');

    const newUserId = typeof newUser === 'object' ? newUser.id : newUser;

    // Generar JWT
    const token = jwt.sign(
      { id: newUserId },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'Usuario registrado exitosamente',
      userId: newUserId,
      token,
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({
      error: 'Error interno del servidor',
      detail: error instanceof Error ? error.message : String(error)
    });
  }
};

// Login de usuario
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Validar que todos los campos requeridos estén presentes
    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña son requeridos' });
    }

    // Buscar el usuario por email
    const user = await knex<User>('users')
      .where('email', email)
      .first();

    if (!user) {
      return res.status(401).json({ error: 'Email o contraseña incorrectos' });
    }

    // Verificar la contraseña
    const isPasswordValid = await bcryptjs.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Email o contraseña incorrectos' });
    }

    // Generar JWT
    const token = jwt.sign(
      { id: user.id },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login exitoso',
      userId: user.id,
      token,
      user: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('Error al hacer login:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};

// Actualizar usuario
export const updateUser = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.userId;

    // Verificar que userId existe
    if (!userId) {
      return res.status(401).json({ error: 'Usuario no autenticado' });
    }

    const { nombre, email, password } = req.body;

    // Construir objeto de actualización
    const updateData: Partial<User> = {};

    if (nombre) updateData.nombre = nombre;
    if (email) {
      // Verificar que el nuevo email no esté en uso por otro usuario
      const existingUser = await knex<User>('users')
        .where('email', email)
        .andWhere('id', '!=', userId)
        .first();

      if (existingUser) {
        return res.status(409).json({ error: 'El email ya está en uso' });
      }
      updateData.email = email;
    }

    if (password) {
      updateData.password = await bcryptjs.hash(password, 10);
    }

    // Si no hay nada para actualizar
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: 'No hay campos para actualizar' });
    }

    // Actualizar el usuario
    await knex<User>('users')
      .where('id', userId)
      .update(updateData);

    // Obtener el usuario actualizado
    const updatedUser = await knex<User>('users')
      .where('id', userId)
      .first();

    res.json({
      message: 'Usuario actualizado exitosamente',
      user: {
        id: updatedUser?.id,
        nombre: updatedUser?.nombre,
        email: updatedUser?.email,
        role: updatedUser?.role,
      },
    });
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
};
