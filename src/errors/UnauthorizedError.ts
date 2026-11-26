import { HttpStatus } from "../types/http-status";
import { AppError } from "./AppError";

export class UnauthorizedError extends AppError {
    constructor(){
        super('Invalid Credentials', HttpStatus.UNAUTHORIZED);
    }
}