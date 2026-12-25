import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parseProducts } from "../src/parse.ts";

const html = readFileSync("test/sample-page.html", "utf8");
test("Finds every valid ball on the test page", () => {
    const products = parseProducts(html);
    assert.equal(products.length, 6);
    assert.deepEqual(products[0], {
        name: "ball1",
        brand: "brand1",
        priceCents: 5775,
        model: "V1234",
        link: "example.com/brand1",
    });
    assert.deepEqual(products[1], {
        name: "ball2",
        brand: "brand2",
        priceCents: 12342,
        model: "B_44994",
        link: "example.com/brand2",
    });
    assert.deepEqual(products[2], {
        name: "ball3",
        brand: "brand3",
        priceCents: 553,
        model: "ZZZ111",
        link: "example.com/brand3",
    });
    assert.deepEqual(products[3], {
        name: "ball4",
        brand: "brand4",
        priceCents: 129900,
        model: "V1234",
        link: "example.com/brand4",
    });
    assert.deepEqual(products[4], {
        name: "crossout-price",
        brand: "brand8",
        priceCents: 2999,
        model: "V1234",
        link: "example.com/brand8",
    });
    assert.deepEqual(products[5], {
        name: "missing-model",
        brand: "brand9",
        priceCents: 2999,
        model: null,
        link: "example.com/brand9",
    });
});

test("Skips a ball with no price", () => {
    const products = parseProducts(html);
    const found = products.some((product) => product.name === "missing-price");
    assert.equal(found, false);
});

test("Skips a ball with price range", () => {
    const products = parseProducts(html);
    const found = products.some((product) => product.name === "range-price");
    assert.equal(found, false);
});

test("Skips a ball with price of 0 or less", () => {
    const products = parseProducts(html);
    const found = products.some((product) => product.name === "zero-price");
    assert.equal(found, false);
});