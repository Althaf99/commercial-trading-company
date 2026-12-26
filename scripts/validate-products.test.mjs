import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { validateProducts } from "./validate-products.mjs";

const product = { id: "sample-item", name: "Sample item", category: "Hardware Items", image: "/products/test.jpg" };

test("accepts an empty catalogue", () => assert.equal(validateProducts([], "public"), 0));
test("rejects missing photos", () => assert.throws(() => validateProducts([product], "public"), /image file not found/));
test("accepts hardware subcategories from JSON", () => {
	const directory = mkdtempSync(join(tmpdir(), "ctc-category-"));
	try {
		mkdirSync(join(directory, "products"));
		writeFileSync(join(directory, "products", "test.jpg"), "fixture");
		assert.doesNotThrow(() => validateProducts([{ ...product, category: "Hand Tools" }], directory));
	} finally {
		rmSync(directory, { recursive: true, force: true });
	}
});
test("rejects invalid photo paths", () => assert.throws(() => validateProducts([{ ...product, image: "/products/../test.jpg" }], "public"), /valid/));
test("rejects invalid product ids", () => assert.throws(() => validateProducts([{ ...product, id: "Invalid ID" }], "public"), /id/));
test("accepts and validates product size variants", () => {
	const directory = mkdtempSync(join(tmpdir(), "ctc-variants-"));
	try {
		mkdirSync(join(directory, "products"));
		writeFileSync(join(directory, "products", "test.jpg"), "fixture");
		assert.equal(validateProducts([{ ...product, sizes: [{ size: "Small", price: "100" }] }], directory), 1);
		assert.equal(validateProducts([{ ...product, sizes: [{ size: "Small", price: "100" }, { size: "Large", price: "180" }] }], directory), 1);
	} finally {
		rmSync(directory, { recursive: true, force: true });
	}
});
test("accepts a complete product and rejects duplicate IDs", () => {
	const directory = mkdtempSync(join(tmpdir(), "ctc-products-"));
	try {
		mkdirSync(join(directory, "products"));
		writeFileSync(join(directory, "products", "test.jpg"), "fixture");
		assert.equal(validateProducts([{ ...product, featured: true }], directory), 1);
		assert.equal(validateProducts([{ ...product, description: "Product details" }], directory), 1);
		assert.throws(() => validateProducts([{ ...product, description: 123 }], directory), /description/);
		assert.throws(() => validateProducts([product, product], directory), /duplicate id/);
	} finally {
		rmSync(directory, { recursive: true, force: true });
	}
});