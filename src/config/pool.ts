import { Pool, PoolClient } from 'pg';


const env = process.env;

export const pool = new Pool({
    host: env.POSTGRES_HOST || 'localhost',
    database: env.POSTGRES_DB,
    user: env.POSTGRES_USER,
    password: env.POSTGRES_PASSWORD,
    port: Number(env.POSTGRES_PORT || 5432),
});


export async function getClient(poolFromParams?: Pool): Promise<PoolClient> {
    const normalizedPool = poolFromParams ?? pool;
    return await normalizedPool.connect();
}