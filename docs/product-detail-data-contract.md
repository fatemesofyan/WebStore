# Product detail data contract

The product-detail UI is data-source agnostic. `productDetailService.js` reads the mock catalog and passes it through `productDetailAdapter.js`. A future API response must be mapped to this frontend contract; the backend DTO has not yet been verified.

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

- `id` is the backend variant identifier used for cart operations. The adapter creates a separate UI `key`; a repeated variant identity is not eligible for purchase.
- `price`, `originalPrice`, and `stock` belong to this variant, not the parent product. Prices are positive safe integers in toman, not rial. `price` is the final unit price; `originalPrice` is optional and is accepted only when strictly greater than `price`. The UI derives the discount rate from these two amounts, never from an unrelated product-level percentage. Quantity totals are display estimates, not authoritative checkout amounts.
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

The callback must return `true` or `{ "success": true }` only after the operation is confirmed; all other responses are treated as failure. `ProductGallery.jsx` and `ProductPurchasePanel.jsx` are client boundaries. Connect the cart/favorites operations inside these client components or their client-side hooks (not through a function prop from the server route). Until a cart handler is connected, purchase remains disabled. Gallery favorites remain local/temporary unless a controlled value and handler are supplied.

The frontend must not be treated as the authority for price, stock, discounts, or totals. The backend must resolve and validate those values.

## Fragrance information

The detail content contains:

- `displayName`, `subtitle`, `tagline`, `description`
- `notes`: an array of `{ id, type, title, description, ingredients }`; `type` is `TOP`, `HEART` or `BASE`. Each ingredient is `{ id, name, imageUrl }` (optional image URL displayed alongside the note).
- `specifications`: an array of `{ label, value }`
- `fragranceFamily`, `accords`: accord entries are `{ id, name, intensity }`, where intensity is optional and on a 0–100 scale. `accordIntensityIsDemo` identifies preview-only intensity scores. Unknown scores are shown without bars.
- `performance`: optional input object `{ longevity: { label, intensity }, projection: { label, intensity } }`; each intensity is optional on a 0–100 scale. The adapter returns a list of known metrics only. No unverified performance values are generated.
- `reviews`: optional array of `{ id, authorName, comment, rating, createdAt, verifiedPurchase }`; ratings and ISO dates are optional, and verified-purchase labels require an explicit true flag.
- `ratingBreakdown`: optional complete array of five `{ stars, count }` entries, one per star level (1–5) with nonnegative integer counts. Incomplete distributions are hidden rather than implying missing values are zero.
- Registering a review requires a real client-side review workflow; the optional `onWriteReview` handler must be connected inside a client boundary. The control stays hidden until that handler is available.

The API adapter should normalize its DTO to this shape. The visual components should not need to know the backend's raw field names.

## Image CDN configuration

When the production image host is known, configure only that trusted host in the deployment environment:

```bash
MEMORA_IMAGE_HOST=images.example.com
```

The Next.js config reads this value and allows HTTPS images from that hostname without a query string. Local `/public` images continue to work without this variable. If the CDN requires query parameters, explicitly adjust the `search` pattern. Do not use a wildcard hostname or accept image hosts directly from request data. Product image URLs should be publicly readable by the image optimizer; it does not forward end-user authorization headers.

## Related products

The service returns `relatedProducts` alongside `product` and `content`. The presentation component does not read the mock catalog.

Related entries without a verified image may be shown as text-only product links. The service must not substitute a photo of a different fragrance. Brand-only matches are described as related, not necessarily olfactorily similar.

## Catalog references (preview data)

- Coco Mademoiselle EDP, 2001; Jacques Polge: https://www.chanel.com/kw-en/about-chanel/the-house-of-chanel/2000/ and https://www.chanel.com/al/fragrance/p/116190/coco-mademoiselle-crush-absolu-ambery-intense/
- Sauvage EDP, 2018; François Demachy: https://www.parfumo.com/Perfumes/Dior/Sauvage_Eau_de_Parfum and https://www.fragrantica.com/news/Dior-Sauvage-Eau-de-Parfum-10382.html

Country of manufacture, season, longevity and projection require verified catalog data; unavailable fields are omitted.
