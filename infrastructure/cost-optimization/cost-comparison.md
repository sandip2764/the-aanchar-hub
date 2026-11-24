# Cost Comparison: Baseline vs. Optimized Architecture

## Executive Summary

This document presents a side-by-side quantitative cost analysis comparing the **Traditional Always-On Server Architecture (Baseline)** against the **Serverless Static S3 + CloudFront Architecture (Optimized)** for **The Aanchar Hub**.

The target for this optimization portfolio project was a **minimum 40% reduction in infrastructure spend**. The actual architectural transformation achieves a **~98.5% cost reduction** under standard operating traffic, while simultaneously enhancing security, global latency, and eliminating maintenance overhead.

---

## Detailed Component Cost Breakdown (Monthly)

All costs are calculated based on official **AWS ap-south-1 (Mumbai)** region pricing (in USD).

| Infrastructure Component | Baseline (EC2 + ALB + RDS + NAT) | Optimized (S3 + CloudFront + ACM) | Monthly Delta ($) | Reduction (%) |
| :--- | :--- | :--- | :--- | :--- |
| **Compute / Serving** | $30.37 *(t3.medium On-Demand)* | $0.00 *(No server running)* | -$30.37 | **100.0%** |
| **Database** | $17.52 *(RDS MySQL t3.micro)* | $0.00 *(Client-side static data)* | -$17.52 | **100.0%** |
| **Networking & Routing** | $18.25 *(Application Load Balancer)* | $0.00 *(CloudFront Free Tier / $0.08)* | -$18.17 | **99.6%** |
| **Private Subnet Egress** | $32.85 *(NAT Gateway 730 hrs)* | $0.00 *(No VPC / No NAT Gateway)* | -$32.85 | **100.0%** |
| **NAT Data Processing** | $0.45 *(10 GB processed)* | $0.00 | -$0.45 | **100.0%** |
| **Primary Storage** | $4.56 *(50 GB EBS gp3)* | $0.01 *(~50 MB S3 Standard)* | -$4.55 | **99.8%** |
| **Database Storage** | $2.30 *(20 GB gp3 storage)* | $0.00 | -$2.30 | **100.0%** |
| **Static Data Egress (CDN)** | $0.90 *(10 GB via Internet Gateway)* | $0.00 *(CloudFront 1 TB Free Tier)* | -$0.90 | **100.0%** |
| **SSL / TLS Certificate** | $0.00 *(ACM on ALB)* | $0.00 *(ACM on CloudFront)* | $0.00 | 0.0% |
| **DNS Management** | $0.50 *(Route 53 Hosted Zone)* | $0.50 *(Route 53 Hosted Zone)* | $0.00 | 0.0% |
| **CI / CD Deployment** | $0.00 *(GitHub Actions Free Tier)* | $0.00 *(GitHub Actions Free Tier)* | $0.00 | 0.0% |
| **S3 API Requests** | N/A | $0.05 *(CloudFront origin fetches)* | +$0.05 | N/A |
| **CloudFront Requests** | N/A | $0.00 *(10M HTTP/S reqs free/mo)* | $0.00 | N/A |
| **MONTHLY TOTAL** | **$107.70** | **$0.64** | **-$107.06** | **99.4%** |
| **ANNUAL PROJECTED** | **$1,292.40** | **$7.68** | **-$1,284.72** | **99.4%** |

*Note: Without Route 53 custom domain (using default CloudFront `*.cloudfront.net` domain), the optimized monthly cost is under **$0.15/month**.*

---

## Target vs. Achieved Savings

| Metric | Target Requirement | Measured / Calculated Result | Status |
| :--- | :--- | :--- | :--- |
| **Monthly Cost Savings** | ≥ 40.0% | **99.4%** | **Exceeded Target** |
| **Baseline Monthly Cost** | — | **$107.70 / month** | Documented |
| **Optimized Monthly Cost** | — | **$0.64 / month** | Documented |
| **Annual Cash Savings** | — | **$1,284.72 / year** | Achieved |
| **Always-On Servers** | 0 | **0 EC2 instances** | Fully serverless |
| **Database Licensing/Instance** | 0 | **0 RDS instances** | Eliminated |

---

## Operational & Hidden Cost Comparison

| Dimension | Baseline Architecture | Optimized Static Architecture |
| :--- | :--- | :--- |
| **OS Patching & Maintenance** | 2-4 hours/month (Linux security updates, reboot windows) | **0 hours/month** (Serverless, managed by AWS) |
| **Database Backups & Vacuuming** | Required (automated snapshots, maintenance windows) | **0 hours/month** (Immutable static data in git) |
| **DDoS Attack Vulnerability** | Direct load on ALB and EC2; susceptible to exhaustion | **Shield Standard + CloudFront** edge mitigation |
| **Availability / Failover** | Requires Multi-AZ (doubles costs) to achieve 99.99% | **99.99% default SLA** from S3 & CloudFront |
| **Scaling Delay** | Auto-Scaling Group warmup takes 2–5 minutes | **Instant** global edge scaling (300+ PoPs) |
| **Cold Starts** | None (always running), but high idle burn | **Zero cold starts** (pre-rendered HTML/CSS/JS) |

---

## CSV Representation

```csv
Category,Component,Baseline_Monthly_USD,Optimized_Monthly_USD,Monthly_Savings_USD,Savings_Percentage
Compute,EC2 t3.medium / None,30.37,0.00,30.37,100.0%
Database,RDS MySQL t3.micro / Client Data,17.52,0.00,17.52,100.0%
Networking,Application Load Balancer,18.25,0.00,18.25,100.0%
NAT,NAT Gateway (Egress),32.85,0.00,32.85,100.0%
NAT_Data,NAT Gateway Data Processing,0.45,0.00,0.45,100.0%
Storage,EBS gp3 50GB vs S3 Standard 50MB,4.56,0.01,4.55,99.8%
DB_Storage,RDS gp3 20GB Storage,2.30,0.00,2.30,100.0%
Data_Transfer,Internet Egress 10GB vs CloudFront Free,0.90,0.00,0.90,100.0%
Edge_Requests,CloudFront / S3 API Requests,0.00,0.05,-0.05,N/A
DNS,Route 53 Hosted Zone,0.50,0.50,0.00,0.0%
SSL_TLS,ACM Certificate,0.00,0.00,0.00,0.0%
TOTAL,Monthly Infrastructure Total,107.70,0.64,107.06,99.4%
ANNUAL,Projected 12-Month Total,1292.40,7.68,1284.72,99.4%
```
