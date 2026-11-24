# Customer Journey & User Flow Documentation

## 1. Flowchart Overview

The ordering flow is designed to be frictionless: **no registration**, **no customer accounts**, **no forgotten passwords**, and **no third-party payment gateway checkout redirects**.

```mermaid
flowchart TD
    A["1. Homepage (Explore Brand & Featured Pickles)"] --> B["2. Shop Catalog (10 Handcrafted Varieties)"]
    B --> C["3. Product Details Page (View Spices, Weight, Price)"]
    C --> D["4. Add to Cart (Select Quantity 1-10)"]
    D --> E["5. Shopping Cart (Review Items & Subtotals)"]
    E --> F["6. Proceed to Checkout"]
    F --> G["7. Enter Delivery Details (Name, Phone, Address, State, PIN)"]
    G --> H["8. Delivery Charge Calculated Dynamically"]
    H --> I["9. Review Mandatory Prepaid Payment Policy"]
    I --> J{"Accept Policy?"}
    J -- No --> K["Place Order Button Remains Disabled"]
    J -- Yes --> L["Click 'Place Order on WhatsApp'"]
    L --> M["10. Encoded WhatsApp Message Sent to Business"]
    M --> N["11. Order Instruction Screen Displayed"]
    N --> O["12. Kitchen Shares UPI/QR via WhatsApp"]
    O --> P["13. Customer Sends Payment Screenshot"]
    P --> Q["14. Manual Verification & Fresh Dispatch"]
```

---

## 2. Step-by-Step Experience Walkthrough

### Phase 1: Exploration
- **Visitor Lands on Homepage**: Greeted with warm cream and mustard tones, editorial typography, and high-resolution artisan jar graphics.
- **Reviews Pickle Varieties**: Can click "Shop Aanchar" or filter by category (Fruit, Vegetable, Chilli) on the Shop page.
- **Inspects Product**: Learns about the sun-ripened preparation, ingredients, net weight (e.g. 400g), and price (₹299).

### Phase 2: Cart Building
- **Adds Products**: Can select desired quantity (1 to 10).
- **Cart Badge Updates**: Header shopping bag icon displays a live item counter badge.
- **Cart Management**: On `/cart/`, user can adjust counts, see per-item totals, or remove items. State is persisted in `localStorage`.

### Phase 3: Delivery Information & Policy Acceptance
- **Customer Details**:
  - Full Name
  - WhatsApp-enabled 10-digit mobile phone number (validated with `/^[6-9]\d{9}$/`)
  - Full delivery address
  - State selection from dropdown
  - City / District
  - 6-digit Indian Postal PIN code (validated with `/^[1-9]\d{5}$/`)
- **Delivery Calculation**:
  - Selecting *West Bengal* computes ₹130 shipping.
  - Other states dynamically calculate their configured fee.
- **Prepaid Policy Agreement**:
  - Customer must check the mandatory acknowledgement: *"I understand and agree that The Aanchar Hub accepts prepaid orders only. Cash on Delivery is not available..."*

### Phase 4: Order Submission via WhatsApp
- **Place Order Click**:
  - Generates the pre-filled WhatsApp message.
  - Opens `https://wa.me/[BUSINESS_NUMBER]?text=[ENCODED_MESSAGE]` in a new tab.
  - Redirects browser to `/order-success/`.

### Phase 5: Verification & Dispatch
- **Customer Sends WhatsApp Message**: The kitchen owner receives the formatted breakdown.
- **Payment Link**: The kitchen replies with the official business UPI ID or QR code.
- **Verification**: Customer sends the payment reference; kitchen team reserves the batch and packages the jars.
