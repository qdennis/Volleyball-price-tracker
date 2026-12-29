import { downloadPage } from "./fetch.ts";
import { parseProducts } from "./parse.ts";
import { saveStore, saveListing, savePrice } from "./save.ts";
import { pool } from "./db.ts"

const url = "https://www.marchants.com/volleyballs/game/";
const html = await downloadPage(url);
const products = parseProducts(html);

if (products.length === 0) {
    throw new Error(`Could not fetch products. Perhaps the HTML was changed?`);
}

products.sort((a, b) => a.priceCents - b.priceCents);

const storeId = await saveStore("Marchants");

for (const ball of products) {
    const listingId = await saveListing(storeId, ball);
    await savePrice(listingId, ball.priceCents)
}
console.log(`Saved ${products.length} prices.`)
await pool.end();