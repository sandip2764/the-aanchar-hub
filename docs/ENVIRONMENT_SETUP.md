# Environment & Local Development Setup

This guide explains how to install dependencies, run the application locally, manage product catalogs, update delivery matrices, and set up your business WhatsApp number.

---

## 1. Local Prerequisites

- **Node.js**: Version 20.x or higher LTS installed.
- **Package Manager**: `npm` (bundled with Node.js) or `pnpm`.
- **Git**: Installed for version control.

---

## 2. Installation & Quickstart

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/the-aanchar-hub.git
cd the-aanchar-hub

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 3. Configuring the Business WhatsApp Number

The WhatsApp number controls where customers are redirected when they click **"Place Order on WhatsApp"**.

### Method 1: Environment Variable (Recommended)
Edit `.env.local`:
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=919876543210
```
*Note: Format must include the country code (e.g. `91` for India) followed by 10 digits without spaces, hyphens, or `+`.*

### Method 2: Central Configuration File
Alternatively, update `src/data/site-config.ts`:
```typescript
export const siteConfig = {
  name: 'The Aanchar Hub',
  whatsappNumber: '919876543210',
  ...
};
```

---

## 4. How to Add or Update Products

Product definitions are located in `src/data/products.ts`.

To add a new product or modify existing prices and weights:
```typescript
{
  id: 'mango-pickle',
  name: 'Mango Pickle (Aam Ka Achar)',
  slug: 'mango-pickle-aam-ka-achar',
  description: 'Full culinary description...',
  shortDescription: 'Brief summary for card preview...',
  weight: '400g',
  price: 299, // In INR
  image: '/images/products/product-mango-pickle.jpg',
  badge: 'Bestseller', // Options: 'Bestseller' | 'New' | 'Popular' | 'Limited'
  category: 'Fruit Pickles',
  inStock: true,
  maxQuantity: 10,
}
```

---

## 5. How to Update Delivery Charges

Delivery fees are configured in `src/data/delivery-config.ts`.

To update the shipping fee for any Indian state or union territory:
```typescript
export const deliveryConfig: DeliveryConfig = {
  stateCharges: {
    'West Bengal': 130, // Current charge
    'Maharashtra': 180,
    'Delhi': 170,
    ...
  },
  freeDeliveryThreshold: null, // e.g. set to 999 for free delivery above ₹999
  ...
};
```

---

## 6. Building the Static Production Bundle

To build and verify the static export locally:
```bash
npm run build
```
The compiled, zero-server static assets are output to the `out/` directory. You can preview the production build using any static file server:
```bash
npx serve out
```
