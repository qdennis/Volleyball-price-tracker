import { pool } from "./db.ts";

export async function saveStore(name: string): Promise<number> {
    const result = await pool.query(
        `INSERT INTO stores (name) 
        VALUES ($1) 
        ON CONFLICT (name) do UPDATE SET name = EXCLUDED.name
        RETURNING id`,
        [name],
    );
    return result.rows[0].id
}