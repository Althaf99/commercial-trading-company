import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { validateProducts } from "./validate-products.mjs";

const product = { id: "sample-item", name: "Sample item", category: "Hardware Items", image: "/products/test.jpg" };

test("accepts an empty catalogue", () => assert.equal(validateProducts([], "public"), 0));
test("rejects missing photos", () => assert.throws(() => validateProducts([product], "public"), /image file not found/));
test("rejects unknown categories", () => assert.throws(() => validateProducts([{ ...product, category: "Other" }], "public"), /category/));
test("rejects invalid photo paths", () => assert.throws(() => validateProducts([{ ...product, image: "/products/../test.jpg" }], "public"), /valid/));
test("rejects invalid product ids", () => assert.throws(() => validateProducts([{ ...product, id: "Invalid ID" }], "public"), /id/));
test("accepts a complete product and rejects duplicate IDs", () => {
	const directory = mkdtempSync(join(tmpdir(), "ctc-products-"));
	try {
		mkdirSync(join(directory, "products"));
		writeFileSync(join(directory, "products", "test.jpg"), "fixture");
		assert.equal(validateProducts([{ ...product, featured: true }], directory), 1);
		assert.throws(() => validateProducts([product, product], directory), /duplicate id/);
	} finally {
		rmSync(directory, { recursive: true, force: true });
	}
});