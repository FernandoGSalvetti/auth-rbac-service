import { User } from "../models/user";

export type UserDTO = Omit<User, 'passwordHash'>;