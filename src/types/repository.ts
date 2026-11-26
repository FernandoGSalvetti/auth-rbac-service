import { Pool } from "pg";

export interface Repository {
    pool: Pool;
}