import { HttpStatus } from "../types/http-status";
import { AppError } from "./AppError";

export class ForbiddenError extends AppError {
    constructor(){
        super("You do not have permission to access this resource", HttpStatus.FORBIDDEN);
    }
}