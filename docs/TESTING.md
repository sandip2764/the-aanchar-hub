# Testing Strategy & Verification Guide

This document describes the testing architecture, test suites, and acceptance criteria for **The Aanchar Hub**.

---

## 1. Testing Frameworks & Architecture

| Level | Tool / Library | Focus |
| :--- | :--- | :--- |
| **Unit & Integration** | Vitest + React Testing Library | Cart calculations, delivery charge lookups, Zod form validations, WhatsApp message formatting, and state management. |
| **End-to-End (E2E)** | Playwright | Full customer purchase journey from Homepage → Shop → Cart → Checkout form validation → WhatsApp redirect. |
| **Static Build Verification** | Next.js Build (`next build`) | Strict verification that `output: 'export'` compiles 100% of routes to static HTML with zero SSR dependencies. |

---

## 2. Test Cases Coverage (Section 13 Requirements)

The automated test suites directly enforce all 21 acceptance criteria:

1. **Website opens successfully**: Root layout, header, footer, and fonts render without hydration errors.
2. **All navigation links work**: Links to Home, Shop, Our Story, Reviews, and Cart route properly.
3. **Products display correctly**: All 10 varieties render with image, name, weight, price in ₹, and badge.
4. **Add to Cart works**: Clicking "Add to Cart" increments cart count and stores product in state.
5. **Quantity increment works**: Clamps up to `product.maxQuantity` (10).
6. **Quantity decrement works**: Clamps down to `1` without becoming negative or zero.
7. **Remove from Cart works**: Completely deletes item from cart and recalculates totals.
8. **Cart survives page refresh**: State seamlessly persists to and hydrates from `localStorage`.
9. **Empty cart handled gracefully**: Shows styled empty cart view with CTA to explore shop.
10. **Checkout form validates correctly**: Requires all essential fields before submission.
11. **Invalid phone number rejected**: Rejects numbers not matching 10-digit Indian mobile format (`/^[6-9]\d{9}$/`).
12. **Invalid PIN code rejected**: Rejects non-6-digit codes (`/^[1-9]\d{5}$/`).
13. **Delivery charge calculates correctly**: Dynamically looks up selected state (e.g. ₹130 for West Bengal).
14. **Order subtotal is correct**: Accurately sums `price × quantity` across all items.
15. **Final total is correct**: Computes `subtotal + deliveryCharge`.
16. **Payment policy acceptance mandatory**: Checkbox must be explicitly checked or button remains disabled.
17. **WhatsApp message contains every product**: Formats item lines with quantity, name, weight, and line item total.
18. **WhatsApp message contains correct customer details**: Formats customer name, district, address, pincode, and phone.
19. **WhatsApp message URL encoded correctly**: Properly uses `encodeURIComponent()`.
20. **Mobile layout works correctly**: Responsive drawer menu, responsive product grids, and sticky checkout summaries.
21. **AWS static build completes successfully**: `next build` generates clean `out/` directory with zero runtime errors.

---

## 3. Running Automated Tests

```bash
# Run Vitest unit & integration tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with code coverage report
npm run test:coverage

# Run Playwright end-to-end tests
npx playwright test
```
