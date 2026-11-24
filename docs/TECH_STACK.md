# Technical Stack Documentation

## 1. Frontend Technologies

| Technology | Version | Purpose & Architectural Justification |
| :--- | :--- | :--- |
| **Next.js (App Router)** | `16.x` | Modern React framework configured with `output: 'export'`. Generates static HTML/CSS/JS with zero Node.js server dependency at runtime. |
| **React** | `19.x` | Industry-standard declarative UI component library. |
| **TypeScript** | `5.x` | Strict type safety for products, cart items, customer profiles, and order data contracts. |
| **Tailwind CSS** | `4.x` | Utility-first CSS framework styled with custom warm cream, mustard, and olive green design tokens. |
| **Framer Motion** | `14.x` | Hardware-accelerated transitions, interactive hover lifts, and fluid page animations. |
| **Lucide React** | Latest | Lightweight, accessible SVG icon library for consistent iconography. |
| **React Hook Form** | `7.x` | Performant, uncontrolled form state management with instant validation feedback. |
| **Zod** | `4.x` | Schema validation with regex rules for Indian mobile numbers (`/^[6-9]\d{9}$/`) and PIN codes (`/^[1-9]\d{5}$/`). |

---

## 2. State Management Architecture

- **Cart State**: React Context API (`CartContext`) backed by `useReducer`.
- **Cart Actions**:
  - `ADD_ITEM`: Adds a product or increments quantity if already present (respects `maxQuantity`).
  - `REMOVE_ITEM`: Removes an item by ID.
  - `UPDATE_QUANTITY`: Sets an exact count clamped between `1` and `maxQuantity`.
  - `INCREMENT` & `DECREMENT`: Changes quantity smoothly.
  - `CLEAR`: Flushes cart state.
- **Persistence Layer**: Custom `cart-utils.ts` synchronizing state to `localStorage` under key `aanchar-hub-cart`. SSR-safe with `typeof window !== 'undefined'` boundary checks.

---

## 3. Design System & Typography

- **Headings Font**: *Playfair Display* (Editorial, warm, traditional serif).
- **Body & UI Font**: *Manrope* (Clean, legible modern geometric sans-serif).
- **Color Tokens**:
  - **Background**: `#F8F4E9` (Warm Cream)
  - **Surface**: `#FFFDF7` (Warm Paper White)
  - **Primary Mustard**: `#D9A62E`
  - **Deep Mustard**: `#B9851C`
  - **Olive Green**: `#657044`
  - **Deep Olive**: `#3F4A2D`
  - **Text**: `#29291F` (Deep Charcoal Brown)
  - **Muted Text**: `#777568`
  - **Border**: `#E6DDCA` (Warm Sandstone)

---

## 4. Cloud Infrastructure & DevOps

| Component | AWS Service | Configuration Details |
| :--- | :--- | :--- |
| **Static Hosting Origin** | Amazon S3 | Private bucket with server-side encryption (AES256) and blocked public access. |
| **Global CDN** | Amazon CloudFront | PriceClass_200, HTTP/2 & HTTP/3, redirect-to-https, Origin Access Control (OAC). |
| **SSL / TLS Encryption** | AWS Certificate Manager | Managed public certificates in `us-east-1` for edge HTTPS. |
| **DNS Management** | Amazon Route 53 | Optional apex and subdomain alias A/AAAA records. |
| **Infrastructure as Code** | Terraform | Modular, reusable `.tf` templates adhering to AWS Well-Architected guidelines. |
| **Continuous Integration** | GitHub Actions | Automated linting, Vitest unit testing, and Next.js static build checks on pull requests. |
| **Continuous Deployment** | GitHub Actions + OIDC | Secure keyless AWS authentication (`aws-actions/configure-aws-credentials@v4`) syncing files to S3 and invalidating CloudFront cache. |
