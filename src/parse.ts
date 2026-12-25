import * as cheerio from "cheerio";
import type {Product} from "./product.ts";
import { parse } from "path";

export function parseProducts(html: string) : Product[] {
    const $ = cheerio.load(html);
    const products: Product[]= [];

    for (const element of $(".product article")) {
        const product = $(element);

        const name = product.attr("data-name");
        const brand = product.attr("data-product-brand");
        const priceText = product.attr("data-product-price");
        const model = product.find(".card-sku span:last-child").text().trim();
        const link = product.find(".card-figure a").attr("href");

        console.log(name, brand, priceText, model, link);
    }
        
    return products
}