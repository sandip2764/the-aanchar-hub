# Cost Modeling Assumptions and Methodology

## 1. Operating Parameters & Workload Assumptions

To model both architectures on an objective, equivalent foundation, the following workload profile is established for **The Aanchar Hub**:

| Parameter | Value | Justification |
| :--- | :--- | :--- |
| **Monthly Unique Visitors** | 2,500 visitors | Expected early-stage traffic for artisan home kitchen store. |
| **Pages Viewed per Visitor** | 4 pages | Home → Shop → Product Details → Cart / Checkout. |
| **Total Monthly Pageviews** | 10,000 pageviews | 2,500 visitors × 4 page views. |
| **Average Page Payload** | 450 KB | Next.js pre-rendered HTML, optimized CSS, JS bundles, and SVG jar graphics. |
| **Total Monthly Data Egress** | ~4.5 GB to 10 GB | 10,000 pageviews × 450 KB ≈ 4.5 GB. Factoring in repeat requests and uncached assets, we conservatively assume 10 GB. |
| **Static Build Artifact Size** | ~50 MB | Pre-rendered static pages, SVG assets, CSS, and client-side JavaScript. |
| **Target AWS Region** | `ap-south-1` (Mumbai) | Chosen for minimum latency to domestic Indian customers. |
| **Currency** | USD ($) | Standard AWS billing currency, converted to INR for business reporting. |

---

## 2. Baseline Architecture Assumptions

1. **Pricing Model**: Standard AWS On-Demand hourly pricing. No 1-year or 3-year Savings Plans or Reserved Instances (RIs) are applied, reflecting typical initial small-business setups before financial commitments are made.
2. **Compute Sizing (`t3.medium`)**:
   - Chosen because a dynamic Next.js application server with SSR/ISR requires Node.js runtime memory (~500MB–1.5GB under concurrent load) and 2 vCPUs to prevent throttling during traffic bursts.
   - Run duration: 730 hours/month (always on 24/7).
3. **Database (`RDS MySQL db.t3.micro`)**:
   - Provisioned for storing user sessions, orders, product inventory, and customer records in traditional dynamic designs.
   - Single-AZ deployment with 20 GB gp3 storage.
4. **Networking**:
   - Single Application Load Balancer (ALB) across 2 Availability Zones for SSL termination and traffic routing.
   - NAT Gateway running 730 hours/month in the public subnet to allow the private EC2 and RDS instances to download security updates, npm packages, and make outbound API calls.
5. **Storage**:
   - 50 GB gp3 root EBS volume for Amazon Linux 2023 OS, Docker/Node runtime, dependencies, and application logs.

---

## 3. Optimized Architecture Assumptions

1. **Static Build (`output: 'export'`)**:
   - Next.js compiles the entire e-commerce store into zero-runtime static HTML, CSS, JavaScript, and SVG assets.
   - No application server, Node.js process, or container runtime required.
2. **Storage (`Amazon S3 Standard`)**:
   - Bucket size: ~50 MB total storage.
   - S3 Standard pricing in ap-south-1 is $0.025/GB/month. A 50 MB footprint costs **$0.00125/month** (rounds to < $0.01).
   - Origin Access Control (OAC) prevents direct public bucket access, routing all traffic strictly through CloudFront.
3. **Content Delivery Network (`Amazon CloudFront`)**:
   - CloudFront Always Free Tier provides **1 TB of data transfer out** and **10,000,000 HTTP/HTTPS requests** every month permanently.
   - At 10 GB egress and ~100,000 total asset requests, CloudFront incurs **$0.00** in delivery and request costs.
4. **Security & Certificates (`AWS Certificate Manager`)**:
   - Public SSL/TLS certificates generated via ACM and attached to CloudFront are **100% free of charge**.
5. **DNS (`Amazon Route 53`)**:
   - Optional hosted zone fee: $0.50/month. Query routing to CloudFront alias records is free.

---

## 4. Measurement Methodology via AWS Cost Explorer

To measure and verify actual production savings instead of relying solely on theoretical models, the following measurement methodology must be used:

### Step 1: AWS Resource Tagging
All resources deployed via Terraform are tagged with:
```hcl
tags = {
  Project     = "TheAancharHub"
  Environment = "Production"
  ManagedBy   = "Terraform"
}
```

### Step 2: Activate Cost Allocation Tags
1. Navigate to **AWS Billing and Cost Management Console** → **Cost Allocation Tags**.
2. Select the `Project` user-defined tag.
3. Click **Activate**. Note: It takes up to 24 hours for AWS to start recording tag-based costs.

### Step 3: Configure AWS Cost Explorer Filters
1. Open **AWS Cost Explorer**.
2. Set Date Range: Last 30 Days or Monthly View.
3. Set Group by: **Service** or **Usage Type**.
4. Set Filter: `Tag: Project = TheAancharHub`.
5. Observe actual daily and monthly run rates.

---

## 5. Limitations of This Analysis

1. **Traffic Scale Variations**:
   - If traffic spikes beyond 1 TB/month, CloudFront egress charges begin at $0.085/GB in India. Even at 10 TB/month, static CloudFront is vastly more economical than scaling EC2 clusters, ALBs, and multi-AZ database read replicas.
2. **Static Architecture Trade-offs**:
   - Dynamic inventory countdowns or real-time payment gateway webhooks are not implemented server-side. For The Aanchar Hub's 10-variety boutique model with WhatsApp manual verification, this tradeoff delivers maximum reliability and minimal cost.
3. **Free Tier Eligibility**:
   - The CloudFront permanent free tier is available to all AWS accounts (not just accounts in their first 12 months).
