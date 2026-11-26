import { UserDTO } from './../dtos/user-dto';
import { DatabaseError, Pool } from "pg";
import { RegisterUserDTO } from "../dtos/register-user-dto";
import { ID } from '../types/id';
import { hashPassword } from '../crypto/password/password';
import { CreateUserError } from '../errors/CreateUserError';
import { randomUUID } from 'node:crypto';
import { User } from '../models/user';


export interface UserRepository {
    findByEmail(email: string): Promise<User | null>;
    create(user: RegisterUserDTO): Promise<UserDTO>;
    delete(userId: ID): Promise<void>;
}

export class DbUserRepository implements UserRepository {
    private pool: Pool;
    constructor(pool: Pool) {
        this.pool = pool;
    }

    async create(newUser: RegisterUserDTO): Promise<UserDTO> {
        let user: UserDTO | undefined;
        try {
            const hashedPassword = await hashPassword(newUser.password);
            const id = randomUUID();
            const values = [id, newUser.name, newUser.email, hashedPassword,]

            const query = 'INSERT INTO users (id, name, email, password_hash) VALUES ($1, $2, $3, $4) RETURNING id, email, name, role, created_at AS "createdAt"'
            const createUser = await this.pool.query<UserDTO>(query, values);
            user = createUser.rows[0];
            if (user) {
                return user
            }
            throw new CreateUserError();
        } catch (error) {
            if (error instanceof DatabaseError) {
                throw new CreateUserError()
            }
            throw error;
        }
    };


    async findByEmail(email: string): Promise<User | null> {
        try{
            const values = [email];
            const query = `SELECT id, email, password_hash as "passwordHash", name, role, created_at as "createdAT" FROM users where email = $1`
            const user = (await this.pool.query<User>(query, values)).rows[0];
            if(user){
                return user;
            }
            return null;
        } catch(error){
            throw error;
        }
    };

    async delete(userId: ID): Promise<void> {
        try{
            const query = `DELETE FROM users WHERE id = $1`
            const values = [userId];
            await this.pool.query(query, values);
         } catch (error) {
            throw error;
        }
    };

}