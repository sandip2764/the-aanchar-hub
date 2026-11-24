# System Architecture: The Aanchar Hub

## 1. Architectural Overview

**The Aanchar Hub** follows a modern **Jamstack / Serverless Static Export** architecture. Rather than provisioning virtual machines (EC2) or application containers (ECS/EKS) running continuously to generate pages, Next.js pre-renders all 10 product pages, catalog views, and static assets into immutable static files (`out/`) at build time.

These static files are securely stored in a private Amazon S3 bucket and distributed globally across 300+ Edge Locations via Amazon CloudFront.

---

## 2. Infrastructure Topology

```mermaid
graph TD
    subgraph Clients["Clients"]
        Mobile["Mobile Browser (Chrome / Safari)"]
        Desktop["Desktop Browser (Edge / Firefox)"]
    end

    subgraph AWSCloud["AWS Global Infrastructure"]
        subgraph EdgeLayer["Edge Delivery Layer"]
            Route53["Amazon Route 53<br/>DNS Service"]
            ACM["AWS Certificate Manager<br/>SSL/TLS (us-east-1)"]
            CloudFront["Amazon CloudFront<br/>Edge Distribution (PoPs)"]
        end

        subgraph OriginLayer["Origin Layer (ap-south-1)"]
            OAC["Origin Access Control<br/>(OAC Identity)"]
            S3["Amazon S3 Bucket<br/>(Private Static Files)"]
        end
    end

    subgraph External["External Integrations"]
        WhatsApp["WhatsApp Mobile / Web Application"]
        Owner["Business UPI Application<br/>(GPay / PhonePe / Paytm)"]
    end

    Mobile --> Route53
    Desktop --> Route53
    Route53 --> CloudFront
    ACM -.-> CloudFront
    CloudFront -->|Signed AWS Signature v4| OAC
    OAC --> S3

    Mobile -->|"WhatsApp Order Link (wa.me)"| WhatsApp
    Desktop -->|"WhatsApp Order Link (wa.me)"| WhatsApp
    WhatsApp -->|"Customer Order & Payment Proof"| Owner
```

---

## 3. Data Flow & Security Model

### A. Static Asset Serving
1. User requests `https://theaancharhub.com/shop/mango-pickle-aam-ka-achar/`.
2. Route 53 routes the DNS request to the nearest CloudFront Point of Presence (PoP).
3. If the page is cached at the edge, CloudFront returns it in <30ms with Gzip/Brotli compression.
4. If uncached (cache miss), CloudFront signs an AWS Signature v4 request using **Origin Access Control (OAC)** and retrieves the file from the private S3 bucket.
5. The S3 bucket policy strictly permits `s3:GetObject` only when `aws:SourceArn` matches the CloudFront distribution ARN. Direct HTTP requests to S3 are blocked.

### B. Client-Side Checkout & WhatsApp Integration
1. Customer inputs name, phone, address, state, and pincode.
2. Zod validates formatting client-side.
3. State-wise delivery charge is calculated from `delivery-config.ts` (e.g. ₹130 for West Bengal).
4. Customer agrees to prepaid policy checkbox.
5. `generateOrderMessage()` builds the structured Indian WhatsApp order summary.
6. `encodeURIComponent()` converts the text into a safe URL query string.
7. `openWhatsApp()` triggers `https://wa.me/[PHONE]?text=[ENCODED_MESSAGE]`.
8. Order details are saved to `sessionStorage` for display on the order instruction screen.
9. No sensitive banking details, passwords, or credit cards are ever collected or stored.

---

## 4. Component Structure Diagram

```
src/
├── app/                  # Next.js App Router (Pages, Layout, Sitemap, Robots)
│   ├── layout.tsx        # Global fonts, metadata, Header & Footer
│   ├── page.tsx          # Homepage with Hero, Featured, Story, Reviews
│   ├── shop/             # Shop catalog & dynamic [slug] details
│   ├── cart/             # Shopping Cart with Flipkart-style interactions
│   ├── checkout/         # Delivery address form & Zod validation
│   ├── order-success/    # Post-order WhatsApp verification guidance
│   ├── our-story/        # Detailed brand narrative
│   ├── payment-policy/   # Strict prepaid policy terms
│   └── policies/         # Legal & privacy policies
├── components/           # Reusable UI & Layout Components
│   ├── layout/           # Sticky Header, Footer with links
│   ├── ui/               # Button, Badge, StarRating
│   ├── product-card.tsx  # Product display card with hover animation
│   ├── quantity-selector # Plus/minus counter with limits
│   ├── empty-cart.tsx    # Styled empty state view
│   └── providers.tsx     # Context providers wrapper
├── context/              # React Context (Cart & Checkout state)
├── data/                 # Pure TypeScript data (Products, Config, Delivery, Reviews)
├── lib/                  # Utilities (WhatsApp formatting, Zod schemas, cn)
└── types/                # Core TypeScript interfaces
```
