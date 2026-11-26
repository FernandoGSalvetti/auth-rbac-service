import { UserDTO } from './../dtos/user-dto';
import { UserRepository } from "../repositories/user-repository";
import { RegisterUserDTO } from '../dtos/register-user-dto';
import { UserNotExistsError } from '../errors/UserNotExistsError';
import { verifyPassword } from '../crypto/password/password';
import { InvalidCredentialsError } from '../errors/InvalidCredentialsError';
import { sign } from '../crypto/jwt/jwt';
import { EXPIRATION_TIME } from '../consts/experiaton-time';
import { JWT_SECRET } from '../consts/jwt-secret';
import { LoginDTO } from '../dtos/login-dto';

export class AuthService {
    private userRepository: UserRepository;

    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    async login(entry: Omit<RegisterUserDTO, 'name'>): Promise<LoginDTO> {
        const user = await this.userRepository.findByEmail(entry.email);
        if (user) {
            const isPasswordValid = await verifyPassword(user.passwordHash, entry.password);
            if (isPasswordValid) {
                const token = sign({ role: user.role, sub: user.id }, JWT_SECRET, EXPIRATION_TIME);
                const loginDto: LoginDTO = {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    role: user.role,
                    createdAt: user.createdAt,
                    token
                }
                return loginDto;
            }
        }
        throw new InvalidCredentialsError();
    };

    async register(entry: RegisterUserDTO): Promise<UserDTO> {
        const register = await this.userRepository.create(entry);
        return register;
    };

}