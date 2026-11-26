import { HttpStatus } from "../types/http-status";
import { AppError } from "./AppError";

export class InternalServerError extends AppError {
    constructor(){
        super('An internal server ocurred', HttpStatus.INTERNAL_SERVER_ERROR);
    }
}