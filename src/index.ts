import { readFileSync } from "node:fs";
import { parseProducts } from "./parse.ts";

const html = readFileSync("saved-pages/marchants.html", "utf8");
const products = parseProducts(html);
products.sort((a, b) => a.priceCents - b.priceCents);

for (const ball of products) {
    console.log(`$${(ball.priceCents / 100).toFixed(2)}  ${ball.name} (${ball.model})`);
}