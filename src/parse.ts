import * as cheerio from "cheerio";
import type {Product} from "./product.ts";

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

        if (!name || !priceText?.trim() || !link) {
            console.warn("Could not find an item.")
            continue //log this somewhere
        }

        const price = Number(priceText.replaceAll(",", ""));

        if (Number.isNaN(price)) {
            console.warn("Could not retrieve price for " + name)
            continue
        }

        const priceCents = Math.round(price * 100);

        const newProduct: Product = {
            name: name,
            brand: brand ?? null,
            priceCents: priceCents,
            model: model || null,
            link: link
        }

        products.push(newProduct);


    }
        
    return products
}