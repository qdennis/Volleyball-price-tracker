import express from "express";
import { pool } from "./db.ts";


const app = express();

app.get("/health", (request, response) => {
    response.json({status: "ok"});
});

app.get("/products", async (request, response) => {
    const result = await pool.query(
        `SELECT DISTINCT ON (listings.id) products.id, products.name, products.brand, products.model, stores.name AS store, listings.link,
        price_snapshots.price_cents, price_snapshots.seen_at
        FROM listings
        JOIN products ON products.id = listings.product_id
        JOIN stores ON stores.id = listings.store_id
        JOIN price_snapshots ON price_snapshots.listing_id = listings.id
        ORDER BY listings.id, seen_at DESC;`);
    response.json(result.rows);
});


app.listen(3000, () => {
    console.log("Listening on http://localhost:3000");
});