# Commercial Trading catalogue

A mobile-friendly, static product catalogue for Commercial Trading. There is no backend, customer account, database, or admin login. Product details and photographs are stored in the repository and become visible after the website is rebuilt and published.

## Run locally

Install Node.js and run:

```sh
npm install
npm run dev
```

Open the local address printed in the terminal. To check the project and create the static website:

```sh
npm test
npm run lint
npm run build
```

The finished static website is in `out/`. The build validates product data and image paths before creating the site.

## Add products using GitHub

Only add actual company products and photographs you have permission to publish. The initial catalogue is empty.

1. Sign in to GitHub and open this project's repository. You need permission to edit it.
2. Open `public/products/`, choose **Add file > Upload files**, and upload your product photo. If the folder does not yet exist, create it when adding the first file, or add the photo from a local checkout. Use simple filenames such as `brass-tap.jpg` and optimize images before uploading. Supported formats: JPG, JPEG, PNG, WebP and AVIF.
3. Open `src/data/products.json`, select the pencil icon, and add an entry inside the array. This is an example of the format only; replace every value with your real product details:

```json
[
  {
    "id": "your-product-id",
    "name": "Your product name",
    "category": "Hardware Items",
    "image": "/products/your-photo.jpg",
    "description": "Your actual product description",
    "sizes": [
      { "size": "Size name", "price": "Actual price" },
      { "size": "Another size name", "price": "Actual price" }
    ],
    "specifications": "Your actual specifications",
    "price": "Your actual price",
    "featured": true
  }
]
```

4. Use `Hardware Items` as the category. Each lowercase, hyphenated `id` must be unique and should remain unchanged. `description`, `specifications`, `price`, `sizes`, and `featured` are optional; omit them if not applicable. A comma must separate entries, but must not follow the final entry. Use `sizes` when a product has two or more actual size options. Each size needs a `size` name and a `price`; products with `sizes` do not show one card-level price. The popup shows the available size-price table.
5. Commit the photo and data changes to a branch and merge them together into the publishing branch, so the build never refers to a photo that has not been uploaded. Review the hosting provider's build status. Once its build succeeds, check the product on the Hardware page. Visitors can search the collection and browse additional pages of products.

To remove a product, remove its entry and publish again. Keep copies of the repository, photos and product data. Use Git history to restore earlier versions if necessary; GitHub and the deployed site are not substitutes for independent backups. Do not put passwords or other sensitive information in the repository.

## Hosting

The output can be hosted on a static hosting provider of your choice. Connect the GitHub repository and configure `npm run build` as the build command and `out` as the output directory. Set the Node.js version to a version supported by the installed Next.js release (Node.js 20.9 or later). Configure a custom domain and HTTPS through the chosen provider. Verify its current commercial-use terms, build quotas and pricing before publishing. The repository and provider have not yet been connected by this project.

The category photographs are illustrative images from Pexels and Unsplash, not product photos. Replace them with approved company imagery when available. No social links are shown until official profile URLs are supplied.

Adding a cart or order processing later will require additional backend services, security and a separate design.