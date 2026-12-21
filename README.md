# Byte Shelf

Static storefront for digital products, hosted on GitHub Pages.

## Add or change a product

Edit `products.json`. Each product:

```json
{ "name": "...", "description": "...", "format": "PDF", "price": "$5", "buyUrl": "https://..." }
```

- `buyUrl`: the checkout link from Lemon Squeezy, Gumroad or Stripe. Empty shows "Coming soon".
- `price` of `Free` labels the button "Get it".
- Never put a direct download link to a paid file here: this repo is public. The checkout service delivers the file.

Push to `main` and Pages updates in a minute or two.
