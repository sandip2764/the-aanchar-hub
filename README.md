# The Aanchar Hub 🏺
> **Handcrafted Indian Homemade Pickle E-Commerce Website & AWS FinOps Cost Optimization Project**

[![CI / CD Pipeline](https://github.com/YOUR_USERNAME/the-aanchar-hub/actions/workflows/deploy.yml/badge.svg)](https://github.com/YOUR_USERNAME/the-aanchar-hub/actions)
[![Static Export](https://img.shields.io/badge/Next.js-Static%20Export-black?logo=next.js)](https://nextjs.org)
[![AWS Cost Savings](https://img.shields.io/badge/AWS%20Cost%20Reduction-99.4%25-green)](infrastructure/cost-optimization/optimization-report.md)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS%20v4-38B2AC?logo=tailwind-css)](https://tailwindcss.com)

---

## 📖 Overview

**The Aanchar Hub** is a complete, production-ready e-commerce platform designed for an artisan Indian homemade pickle brand. Selling up to 10 traditional varieties (including signature Mango, Stuffed Red Chilli, Garlic, and Lemon pickles), the website offers a frictionless shopping experience:
- **Zero Friction**: No customer login, no signup, no customer accounts.
- **Client-Side Cart**: Persistent cart powered by `LocalStorage` and React Context API.
- **Prepaid-Only Policy**: Transparent policy requiring 100% online prepayment (Cash on Delivery strictly disabled).
- **Direct WhatsApp Ordering**: Automatically formats dynamic, itemized order messages redirected via WhatsApp for personal payment verification (UPI/QR/Bank).
- **AWS Cost Optimization**: Static architecture deployed via Amazon S3 + CloudFront achieving a **99.4% cost reduction** compared to a conventional EC2/RDS deployment.

---

## 🎨 Design System

- **Palette**: Warm Cream (`#F8F4E9`), Surface (`#FFFDF7`), Primary Mustard (`#D9A62E`), Deep Mustard (`#B9851C`), Olive Green (`#657044`), Deep Olive (`#3F4A2D`), Charcoal Text (`#29291F`).
- **Typography**: *Playfair Display* for editorial headings, *Manrope* for UI and body text.
- **Aesthetic**: Premium Indian artisan pantry, generous whitespace, subtle glassmorphism, and responsive card depth.

---

## 🚀 Quick Start (Local Development)

```bash
# 1. Clone repository
git clone https://github.com/YOUR_USERNAME/the-aanchar-hub.git
cd the-aanchar-hub

# 2. Install dependencies
npm install

# 3. Configure local environment
cp .env.example .env.local

# 4. Start local development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to view the live store.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router) with static export (`output: 'export'`)
- **Languages**: React 19, TypeScript
- **Styling**: Tailwind CSS v4, Lucide React icons, Framer Motion
- **Forms & Validation**: React Hook Form, Zod schema validation
- **Cloud Infrastructure**: AWS S3, CloudFront CDN, ACM (SSL/TLS), Route 53 (DNS)
- **DevOps**: GitHub Actions CI/CD with AWS OIDC, Terraform IaC

---

## ☁️ AWS Cost Optimization Portfolio Project

This project includes a complete FinOps comparative study evaluating server-based vs. serverless static deployments:

- **Baseline Architecture** (EC2 t3.medium + ALB + RDS MySQL + NAT Gateway): **~$107.70 / month**
- **Optimized Architecture** (Private S3 + CloudFront CDN + ACM): **~$0.64 / month**
- **Measured Reduction**: **99.4% Cost Reduction** (Annual cash savings of **$1,284.72 USD**).

Explore the detailed reports:
- [Cost Comparison Table](infrastructure/cost-optimization/cost-comparison.md)
- [Baseline Architecture Spec](infrastructure/cost-optimization/baseline-architecture.md)
- [Optimized Architecture Spec](infrastructure/cost-optimization/optimized-architecture.md)
- [Workload Assumptions & Methodology](infrastructure/cost-optimization/cost-assumptions.md)
- [Executive FinOps Report & Budget Alerts](infrastructure/cost-optimization/optimization-report.md)
- [Editable Spreadsheet (CSV)](infrastructure/cost-optimization/cost-calculator.csv)

---

## 📁 Project Structure

```
the-aanchar-hub/
├── public/                     # Static assets & SVG product jar illustrations
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Homepage (Hero, Featured, Story, Reviews)
│   │   ├── shop/               # Shop catalog & dynamic [slug] details
│   │   ├── cart/               # Shopping cart & subtotal breakdown
│   │   ├── checkout/           # Delivery address form & Zod validation
│   │   ├── order-success/      # Post-order WhatsApp guidance
│   │   ├── our-story/          # Cultural heritage narrative
│   │   ├── payment-policy/     # Prepaid terms & UPI safety
│   │   └── policies/           # Legal terms & privacy policy
│   ├── components/             # Reusable UI, layout & product cards
│   ├── context/                # Cart & Checkout Context providers
│   ├── data/                   # Products, delivery matrix, site config
│   ├── lib/                    # WhatsApp message generator, validators
│   └── types/                  # TypeScript interfaces
├── infrastructure/
│   ├── terraform/              # Terraform AWS IaC templates
│   └── cost-optimization/     # FinOps reports, comparison & CSV models
├── docs/                       # Comprehensive project documentation
└── tests/                      # Automated unit, integration & E2E tests
```

---

## 🧪 Testing

```bash
# Run unit & integration test suites
npm test

# Build static production export
npm run build
```

---

## 📄 License & Ownership

Developed with pride for **The Aanchar Hub**. All rights reserved.
