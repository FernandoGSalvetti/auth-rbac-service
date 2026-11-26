import { UserDTO } from "./user-dto";

export type LoginDTO = UserDTO & {
    token: string;
}