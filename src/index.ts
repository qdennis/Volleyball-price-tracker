import { readFileSync } from "node:fs";
import { parseProducts } from "./parse.ts";

const html = readFileSync("saved-pages/marchants.html", "utf8");
const products = parseProducts(html);
console.log(products.length);