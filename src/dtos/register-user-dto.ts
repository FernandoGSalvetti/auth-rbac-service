import { UserDTO } from "./user-dto";

export type RegisterUserDTO = Omit<UserDTO, 'createdAt' | 'role' | 'id'> & {
    password: string;
}