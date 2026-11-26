import { DbUserRepository } from './../repositories/user-repository';
import { AuthService } from "../services/auth-service";
import { pool } from '../config/pool';
import { RegisterUserDTO } from '../dtos/register-user-dto';

export class AuthController {
    authService: AuthService;
    constructor() {
        this.authService = new AuthService(new DbUserRepository(pool));
    }

    async login(): Promise<void> {
        await this.authService.login({ email: '', password: '' });
    }

    async register(): Promise<void> {
        await this.authService.register({} as RegisterUserDTO);
    }
}