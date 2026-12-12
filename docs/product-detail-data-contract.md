# Product detail data contract

The product-detail UI is data-source agnostic. The mock catalog currently supplies the same normalized shape expected from the future product API.

## Product gallery images

`product.images` is an ordered array. Each item should contain:

```json
{
  "id": "media-id",
  "url": "/images/products/product-main.jpg",
  "alt": "Accessible description of the product image",
  "label": "نمای اصلی",
  "position": 0,
  "isPrimary": true,
  "rotationDegrees": 0
}
```

- `id` must be stable and unique within the product.
- `url` may be a same-origin path or an approved image CDN URL.
- `alt` should describe the actual image, not repeat generic keywords.
- `position` determines thumbnail order.
- `isPrimary` identifies the initial image.
- `rotationDegrees` is optional presentation metadata and defaults to zero.
- An empty `images` array means no verified gallery image is available; the detail page shows a neutral placeholder instead of reusing another product's thumbnail.

For external image URLs, add the real CDN/storage host to `images.remotePatterns` in `next.config.mjs` once the backend/CDN host is known. Do not allow arbitrary hosts.

## Product variants

`product.variants` is the source of truth for volume-specific purchase data:

```json
{
  "id": "variant-id",
  "sku": "PRODUCT-50",
  "volumeMl": 50,
  "label": "۵۰ میل",
  "price": 3900000,
  "originalPrice": 4875000,
  "stock": 15,
  "isDefault": true
}
```

- `id` is the backend variant identifier used for cart operations.
- `price`, `originalPrice`, and `stock` belong to this variant, not the parent product.
- `null` means unknown/not provided; it must not be interpreted as zero stock or zero price.
- The UI prevents purchase when price, stock, or variant ID is missing.
- The backend must revalidate price and inventory when adding to cart and during checkout.

## Add-to-cart callback payload

The purchase panel exposes this callback contract for future cart/API integration:

```json
{
  "productId": "product-id",
  "variantId": "variant-id",
  "sku": "PRODUCT-50",
  "volumeMl": 50,
  "quantity": 1
}
```

The frontend must not be treated as the authority for price, stock, discounts, or totals. The backend must resolve and validate those values.

## Fragrance information

The detail content contains:

- `displayName`, `subtitle`, `tagline`, `description`
- `notes`: an array of `{ id, title, description, ingredients }`
- `specifications`: an array of `{ label, value }`

The API adapter should normalize its DTO to this shape. The visual components should not need to know the backend's raw field names.

## Image CDN configuration

When the production image host is known, configure only that trusted host in the deployment environment:

```bash
MEMORA_IMAGE_HOST=images.example.com
```

The Next.js config reads this value and allows HTTPS images from that hostname without a query string. Local `/public` images continue to work without this variable. If the CDN requires query parameters, explicitly adjust the `search` pattern. Do not use a wildcard hostname or accept image hosts directly from request data. Product image URLs should be publicly readable by the image optimizer; it does not forward end-user authorization headers.
