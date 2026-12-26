import { existsSync, readFileSync } from "node:fs";
import { resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

export function validateProducts(products, publicDirectory) {
  if (!Array.isArray(products)) throw new Error("Products must be a JSON array.");
  const ids = new Set();
  for (const [index, product] of products.entries()) {
    const label = `Product ${index + 1}`;
    if (!product || typeof product !== "object" || Array.isArray(product)) throw new Error(`${label}: must be an object.`);
    if (typeof product.id !== "string" || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(product.id)) throw new Error(`${label}: id must contain lowercase letters, numbers and hyphens.`);
    if (ids.has(product.id)) throw new Error(`${label}: duplicate id ${product.id}.`);
    ids.add(product.id);
    if (typeof product.name !== "string" || !product.name.trim()) throw new Error(`${label}: name is required.`);
    if (typeof product.category !== "string" || !product.category.trim()) throw new Error(`${label}: category is required.`);
    if (typeof product.image !== "string" || !/^\/products\/[a-zA-Z0-9][a-zA-Z0-9._/-]*\.(jpg|jpeg|png|webp|avif)$/i.test(product.image) || product.image.includes("..")) throw new Error(`${label}: image must be a valid /products/ image path.`);
    const imagePath = resolve(publicDirectory, `.${product.image}`);
    if (!imagePath.startsWith(resolve(publicDirectory, "products") + sep) || !existsSync(imagePath)) throw new Error(`${label}: image file not found: ${product.image}.`);
    for (const field of ["description", "specifications", "price"]) if (product[field] !== undefined && typeof product[field] !== "string") throw new Error(`${label}: ${field} must be a string.`);
    if (product.sizes !== undefined) {
      if (!Array.isArray(product.sizes) || product.sizes.length < 1) throw new Error(`${label}: sizes must be an array containing at least one size option.`);
      for (const [sizeIndex, variant] of product.sizes.entries()) {
        if (!variant || typeof variant !== "object" || Array.isArray(variant)) throw new Error(`${label}: size ${sizeIndex + 1} must be an object.`);
        if (typeof variant.size !== "string" || !variant.size.trim()) throw new Error(`${label}: size ${sizeIndex + 1} needs a size name.`);
        if (typeof variant.price !== "string" || !variant.price.trim()) throw new Error(`${label}: size ${sizeIndex + 1} needs a price.`);
      }
    }
    if (product.featured !== undefined && typeof product.featured !== "boolean") throw new Error(`${label}: featured must be true or false.`);
  }
  return products.length;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const products = JSON.parse(readFileSync("src/data/products.json", "utf8"));
    console.log(`Validated ${validateProducts(products, "public")} products.`);
  } catch (error) {
    console.error(`Product validation failed: ${error.message}`);
    process.exitCode = 1;
  }
}