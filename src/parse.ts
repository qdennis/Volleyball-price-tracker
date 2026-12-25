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

        if (!name || !priceText?.trim() || !link) { // data validator
            const missing: string[] = [];
            if (!name) missing.push("name");
            if (!priceText?.trim()) missing.push("price")
            if (!link) missing.push("link")
            
            const missingBallInfo = name || model || "unknown ball"
            console.warn(`Skipped ${missingBallInfo}: missing ${missing.join(", ")}`)

            continue 
        }
        //price validity checkers
        const price = Number(priceText.replaceAll(",", ""));

        if (isNaN(price)) { 
            console.warn(`Price for ${name} is not parsable.`)
            continue
        }
        if (price <= 0) {
            console.warn(`Price of ${name} is 0 or less`)
            continue
        }

        const priceCents = Math.round(price * 100);

        const newProduct: Product = { // construct new type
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