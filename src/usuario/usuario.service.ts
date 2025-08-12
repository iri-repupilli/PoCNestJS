import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuarioService {
  private usuarios = [
    {
      id: 1,
      nombre: 'Juan',
      apellido: 'Pérez',
      email: 'juan.perez@example.com',
      password: '123456',
    },
    {
      id: 2,
      nombre: 'María',
      apellido: 'Gómez',
      email: 'maria.gomez@example.com',
      password: 'abcdef',
    },
    {
      id: 3,
      nombre: 'Carlos',
      apellido: 'López',
      email: 'carlos.lopez@example.com',
      password: 'pass123',
    },
  ];

  findAll() {
    return this.usuarios;
  }

  findOne(id: number) {
    const usuario = this.usuarios.find((user) => user.id == id);
    if (!usuario) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }
    return usuario;
  }

  create(createUsuarioDto: CreateUsuarioDto) {
    // calcular ID siguiente
    const newId =
      this.usuarios.length > 0
        ? Math.max(...this.usuarios.map((u) => u.id)) + 1
        : 1;

    const newUser = { id: newId, ...createUsuarioDto };
    this.usuarios.push(newUser);
    return newUser;
  }

  update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    const index = this.usuarios.findIndex((user) => user.id == id);
    if (index === -1) return null;

    this.usuarios[index] = { ...this.usuarios[index], ...updateUsuarioDto };
    return this.usuarios[index];
  }

  remove(id: number) {
    const index = this.usuarios.findIndex((user) => user.id == id);
    if (index === -1) return null;

    const removed = this.usuarios.splice(index, 1);
    return removed[0];
  }
}
