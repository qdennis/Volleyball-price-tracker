import { pool } from "./db.ts";
import type { Product } from "./product.ts";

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

export async function saveProduct(ball: Product): Promise<number> {
    const result = await pool.query (
        `INSERT INTO products (name, brand, model)
        VALUES ($1, $2, $3)
        RETURNING id`,
        [ball.name, ball.brand, ball.model],
    );
    return result.rows[0].id;
}

export async function saveListing(storeId: number, ball: Product): Promise<number> {
    const existing = await pool.query(
        `SELECT id from listings WHERE link = $1`,
        [ball.link],
    );
    if (existing.rows.length > 0) {
        return existing.rows[0].id;
    }

    const productId = await saveProduct(ball);

    const result = await pool.query(
        `INSERT INTO listings (product_id, store_id, link)
        VALUES($1, $2, $3)
        RETURNING id`,
        [productId, storeId, ball.link],
    );
    return result.rows[0].id;
}

export async function savePrice(listingId: number, priceCents: number): Promise<void> {
    await pool.query(
        `INSERT into price_snapshots (listing_id, price_cents)
        VALUES($1, $2)`,
        [listingId, priceCents]
    )
}