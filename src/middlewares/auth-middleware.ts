import { NextFunction, Response } from "express";
import { verifyJwt } from "../crypto/jwt/jwt";
import { JWT_SECRET } from "../consts/jwt-secret";
import { UnauthorizedError } from "../errors/UnauthorizedError";
import { ForbiddenError } from "../errors/ForbiddenError";
import { AuthenticatedRequest } from "../types/authenticated-request";
import { Role } from "../types/role";
import { AppError } from "../errors/AppError";
import { HttpStatus } from "../types/http-status";

export const getAuthHeader = (req: AuthenticatedRequest) => {
    return req.header('authorization')
};

export const sanitizeToken = (req: AuthenticatedRequest): string => {
    const authHeader = String(getAuthHeader(req));
    const bearerToken = authHeader?.replace('Bearer ', '');
    return bearerToken;
};

export const allowedRole = (allowedRoles: Array<Role>) => (req: AuthenticatedRequest, _res: Response, next: NextFunction) => {
    const role = req?.user.role;
    const allowed = allowedRoles.some(item => item === role);
    if (!allowed) next(new ForbiddenError())
    next()
};

export function allowedJwt(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
    const authHeader = getAuthHeader(req);
    if (!authHeader || !authHeader?.startsWith('Bearer ')) return next(new UnauthorizedError());
    const currentToken = sanitizeToken(req);
    const validate = verifyJwt(currentToken, JWT_SECRET);
    if (validate) {
        req.user = validate;
        return next();
    }
    return next(new UnauthorizedError());
};