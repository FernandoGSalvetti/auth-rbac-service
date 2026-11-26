import { HttpStatus } from "../types/http-status";
import { AppError } from "./AppError";

export class EmptyPasswordError extends AppError {
    constructor() {
        super('The password cannot be blank', HttpStatus.BAD_REQUEST);
    }
}