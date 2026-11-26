import { UUID } from "node:crypto"
import { Role } from "../types/role"

export type User = {
    id: UUID,
    email: string,
    name: string,
    passwordHash: string,
    role: Role,
    createdAt: Date;
};