# The Aanchar Hub - Project Overview

## 1. Introduction

**The Aanchar Hub** is a specialized, production-ready e-commerce web platform designed for an artisan Indian homemade pickle brand. Handcrafted with traditional sun-cured techniques, pure cold-pressed mustard oil, and time-honoured family recipes, the brand showcases and sells up to 10 distinct regional varieties of Indian aanchar (pickle).

The project is built with dual business and technical objectives:
1. **Frictionless Consumer Experience**: Provide a modern, aesthetic, and welcoming shopping journey without barriers (no registration, no customer logins, no passwords, no complicated multi-step payment gateways, no Cash on Delivery).
2. **Extreme AWS Cloud Cost Optimization**: Deliver a production-grade web infrastructure with global CDN acceleration and SSL security that achieves a **99.4% cost reduction** against a traditional EC2/RDS deployment, running at under $1.00 USD per month.

---

## 2. Core Business Characteristics

| Feature | Design Specification | Rationale |
| :--- | :--- | :--- |
| **Product Catalog** | Maximum 10 artisan pickle varieties | Focus on culinary excellence, freshness, and small-batch inventory. |
| **Account Creation** | **Strictly None** (No sign up or sign in) | Eliminates user drop-off and password fatigue. |
| **Cart Persistence** | Browser `LocalStorage` | Instant response, zero server database load, persists across page refreshes. |
| **Payment Model** | **100% Pre-paid Only** (No Cash on Delivery) | Prevents food wastage, fake orders, and courier return losses (RTO). |
| **Order Placement** | **Direct WhatsApp Message Integration** | Direct personal connection between customer and kitchen owner via UPI/QR. |
| **Delivery Calculation** | Configurable State-Wise Matrix | Accurate shipping fees (e.g. ₹130 for West Bengal) calculated prior to ordering. |

---

## 3. High-Level System Architecture

```mermaid
flowchart TD
    User["Customer Browser (Mobile / Desktop)"]
    CloudFront["Amazon CloudFront CDN (Global Edge)"]
    S3["Private Amazon S3 Bucket (Static Export)"]
    WhatsApp["Business WhatsApp API (wa.me)"]
    Owner["Kitchen Business Owner"]

    User -->|"1. HTTPS Request"| CloudFront
    CloudFront -->|"2. Origin Access Control (OAC)"| S3
    S3 -->|"3. Pre-rendered HTML, CSS, JS"| CloudFront
    CloudFront -->|"4. Fast Edge Delivery (<50ms)"| User
    User -->|"5. Composed Order via wa.me"| WhatsApp
    WhatsApp -->|"6. Order Details & Payment Ref"| Owner
    Owner -->|"7. UPI QR / Payment Verification"| User
```

---

## 4. Key Pages & Sections

1. **Homepage (`/`)**:
   - Hero section with editorial typography (*Playfair Display* & *Manrope*), "Tradition in Every Jar" headline, and 3D depth jar illustrations.
   - Featured pickle collection cards with live Add-to-Cart actions.
   - Story preview of authentic rooftop sun-curing traditions.
   - Why Choose Us value pillars (Traditional flavours, quality ingredients, carefully prepared, packed with care).
   - Sample customer reflections and testimonials.
   - Final call to action banner.
2. **Shop Catalog (`/shop/`)**:
   - Complete grid of 10 handcrafted pickle varieties.
   - Category filter pills (Fruit, Vegetable, Chilli).
   - Dynamic price and name sorting.
3. **Product Detail Pages (`/shop/[slug]/`)**:
   - Deep culinary description, ingredients note, weight, and pricing in INR (₹).
   - Interactive quantity selector with stock limits.
   - Add-to-cart confirmation with direct cart shortcut.
   - Related product suggestions.
4. **Shopping Cart (`/cart/`)**:
   - Flipkart-inspired responsive cart experience.
   - Quantity increment, decrement, and item removal.
   - Real-time subtotal and item breakdown.
   - Empty cart illustration and continue shopping triggers.
5. **Checkout & Delivery (`/checkout/`)**:
   - Comprehensive customer delivery form with Zod schema validation.
   - Automatic Indian mobile phone (+91 10-digit) and PIN code (6-digit) verification.
   - Dynamic state-wise delivery charge lookup.
   - Mandatory prepaid policy acceptance checkbox.
   - "Place Order on WhatsApp" dynamic generator.
6. **Order Instruction Page (`/order-success/`)**:
   - Clear post-redirection instructions.
   - One-click button to re-open or copy the formatted order message if pop-ups were blocked.
   - Transparent notice clarifying that order confirmation requires manual UPI payment verification.
7. **Brand Story (`/our-story/`)**:
   - Deep dive into the inspiration, cultural significance, and values behind The Aanchar Hub.
8. **Payment Policy (`/payment-policy/`)**:
   - Detailed terms explaining why COD is unavailable, how UPI/QR payments work, and consumer security guarantees.
