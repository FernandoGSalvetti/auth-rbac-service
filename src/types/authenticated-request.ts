import { Request } from "express";
import { JwtPayload } from "../dtos/jwt";

export type AuthenticatedRequest = Request & { 
    user: JwtPayload;
}