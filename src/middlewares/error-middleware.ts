import { NextFunction, Response } from "express";
import { AppError } from "../errors/AppError";
import { AuthenticatedRequest } from "../types/authenticated-request";
import { HttpStatus } from "../types/http-status";
import { InternalServerError } from "../errors/InternalServerError";

export function errorHandler(err: unknown, req: AuthenticatedRequest, res: Response, next: NextFunction) {
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            message: err.message, errorName: err.name
        });
    }
    const internalServerError = new InternalServerError();
    return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({ message: internalServerError.message, errorName: internalServerError.name });
}