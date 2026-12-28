import { downloadPage } from "./fetch.ts";
import { parseProducts } from "./parse.ts";

const url = "https://www.marchants.com/volleyballs/game/";
const html = await downloadPage(url);
const products = parseProducts(html);

if (products.length === 0) {
    throw new Error(`Could not fetch products. Perhaps the HTML was changed?`);
}

products.sort((a, b) => a.priceCents - b.priceCents);

for (const ball of products) {
    console.log(`$${(ball.priceCents / 100).toFixed(2)}  ${ball.name} (${ball.model ?? "no model"})`);
}