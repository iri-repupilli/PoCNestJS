import { IsEmail, IsString } from 'class-validator';

export class CreateUsuarioDto {
  // @IsNotEmpty()
  // id: number;
  @IsString()
  nombre: string;
  @IsString()
  apellido: string;
  @IsEmail()
  email: string;
  @IsString()
  password: string;
}
