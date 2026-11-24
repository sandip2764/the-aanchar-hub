# AWS Cost Optimization Project Overview

## 1. Project Context & Objectives

As part of an advanced AWS Cloud Architecture & FinOps portfolio, **The Aanchar Hub** was designed to evaluate the financial difference between standard default cloud patterns and workload-optimized serverless architectures.

- **Baseline Architecture**: An always-on EC2 `t3.medium` instance + Application Load Balancer (ALB) + RDS MySQL `db.t3.micro` + VPC NAT Gateway.
- **Optimized Architecture**: A static Next.js export (`output: 'export'`) + Private Amazon S3 Origin + Amazon CloudFront CDN + Origin Access Control (OAC).
- **Target**: Achieve a **minimum 40% reduction** in total infrastructure spend.
- **Measured Result**: Achieved a **99.4% reduction** (Monthly spend plummeted from **$107.70** to **$0.64** USD).

---

## 2. Key Optimization Strategies

### A. Elimination of "Idle Burn"
A standard EC2 instance charges $0.0416/hour every hour of the month regardless of whether 100 people or zero people are browsing. By converting the application into static assets, compute costs drop to **$0.00**.

### B. Bypassing VPC Egress Penalties
A NAT Gateway charges $0.045/hour ($32.85/month) just to bridge private subnets to the internet. Deploying to S3 and CloudFront removes the need for a custom VPC entirely.

### C. CloudFront Permanent Free Tier Utilization
AWS provides:
- **1 TB of Data Transfer Out** per month free forever.
- **10,000,000 HTTP/HTTPS requests** per month free forever.
At our expected volume of 10 GB/month, CloudFront edge distribution is **100% free**.

---

## 3. Financial Comparison Snapshot

| Cost Category | Baseline Monthly | Optimized Monthly | Monthly Savings | % Saved |
| :--- | :--- | :--- | :--- | :--- |
| Compute (EC2 / None) | $30.37 | $0.00 | $30.37 | **100.0%** |
| Database (RDS / None) | $19.82 | $0.00 | $19.82 | **100.0%** |
| Networking (ALB / CDN) | $18.25 | $0.00 | $18.25 | **100.0%** |
| NAT Gateway & Egress | $33.30 | $0.00 | $33.30 | **100.0%** |
| Storage (EBS 50GB / S3 50MB) | $4.56 | $0.01 | $4.55 | **99.8%** |
| Requests & DNS (Route 53) | $1.40 | $0.63 | $0.77 | **55.0%** |
| **Total Monthly Spend** | **$107.70** | **$0.64** | **$107.06** | **99.4%** |
| **Annualized Spend** | **$1,292.40** | **$7.68** | **$1,284.72** | **99.4%** |

---

## 4. Supporting FinOps Documentation

For deep dives, audit models, and budget alerting runbooks, refer to:
- [`infrastructure/cost-optimization/baseline-architecture.md`](../infrastructure/cost-optimization/baseline-architecture.md): Full specification of baseline servers and network.
- [`infrastructure/cost-optimization/optimized-architecture.md`](../infrastructure/cost-optimization/optimized-architecture.md): Deep architectural details of S3 and CloudFront.
- [`infrastructure/cost-optimization/cost-comparison.md`](../infrastructure/cost-optimization/cost-comparison.md): Line-by-line financial ledger.
- [`infrastructure/cost-optimization/cost-assumptions.md`](../infrastructure/cost-optimization/cost-assumptions.md): Workload profile and measurement methodology.
- [`infrastructure/cost-optimization/optimization-report.md`](../infrastructure/cost-optimization/optimization-report.md): Executive summary and AWS Budgets setup.
- [`infrastructure/cost-optimization/cost-calculator.csv`](../infrastructure/cost-optimization/cost-calculator.csv): Raw spreadsheet for custom adjustments.
