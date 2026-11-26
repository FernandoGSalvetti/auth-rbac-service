import { HttpStatus } from "../types/http-status";
import { AppError } from "./AppError";

export class CreateUserError extends AppError {
    constructor() {
        super("An Error occurred when the user are created", HttpStatus.INTERNAL_SERVER_ERROR);
    }
}