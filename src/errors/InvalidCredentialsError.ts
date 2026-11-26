import { HttpStatus } from "../types/http-status";
import { AppError } from "./AppError";

export class InvalidCredentialsError extends AppError {
    constructor(){
        super('Invalid Credentials', HttpStatus.UNAUTHORIZED);
    }
}