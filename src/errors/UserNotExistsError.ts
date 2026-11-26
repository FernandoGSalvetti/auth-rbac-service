import { HttpStatus } from "../types/http-status";
import { AppError } from "./AppError";

export class UserNotExistsError extends AppError {
    constructor(){
        super("User not found in the database", HttpStatus.UNAUTHORIZED);
    }
}