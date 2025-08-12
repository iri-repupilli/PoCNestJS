import { IsEmail, IsString } from 'class-validator';

export class UpdateUsuarioDto {
  // @IsNotEmpty()
  // id: number;
  @IsString()
  nombre?: string;
  @IsString()
  apellido?: string;
  @IsEmail()
  email?: string;
  @IsString()
  password?: string;
}
