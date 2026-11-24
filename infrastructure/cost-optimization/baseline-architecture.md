# Baseline Architecture - Traditional Server-Based Deployment

## Overview

This document describes a conventional server-based architecture for hosting The Aanchar Hub e-commerce website. This architecture represents a common "lift-and-shift" or traditional deployment approach that many small businesses adopt without optimizing for their actual workload requirements.

## Architecture Components

### Compute - EC2 Instance

| Property | Value |
|----------|-------|
| **Instance Type** | t3.medium |
| **vCPUs** | 2 |
| **Memory** | 4 GB |
| **Operating System** | Amazon Linux 2023 |
| **Running Hours** | 730 hrs/month (always-on) |
| **Region** | ap-south-1 (Mumbai) |

**Monthly Cost: $30.37**

The t3.medium instance runs 24/7 to serve the application via a Node.js server (e.g., Express or Next.js SSR mode). This is significantly over-provisioned for a low-traffic informational e-commerce site, but is a common choice for developers who want "room to grow."

**Pricing Calculation:**
- On-Demand rate in ap-south-1: $0.0416/hour
- Monthly: $0.0416 × 730 hours = **$30.37**

### Storage - EBS Volume

| Property | Value |
|----------|-------|
| **Volume Type** | gp3 |
| **Size** | 50 GB |
| **Baseline IOPS** | 3,000 |
| **Baseline Throughput** | 125 MB/s |

**Monthly Cost: $4.56**

A 50GB gp3 volume stores the operating system, application code, dependencies, logs, and provides working space. For a static site with ~50MB of content, this is vastly over-provisioned.

**Pricing Calculation:**
- gp3 rate in ap-south-1: $0.0912/GB/month
- Monthly: $0.0912 × 50 GB = **$4.56**

### Load Balancer - Application Load Balancer (ALB)

| Property | Value |
|----------|-------|
| **Type** | Application Load Balancer |
| **Availability Zones** | 2 |
| **LCU Hours** | ~5/month (low traffic) |

**Monthly Cost: $22.27**

An ALB is provisioned for HTTPS termination, health checks, and to enable future horizontal scaling. For a single-instance, low-traffic site, this is unnecessary overhead.

**Pricing Calculation:**
- Fixed hourly charge: $0.0252/hour × 730 hours = $18.40
- LCU charge: $0.008/LCU-hour × 5 LCU-hours × 730 = $3.87 (estimated)
- Monthly total: **$22.27**

### Database - RDS MySQL

| Property | Value |
|----------|-------|
| **Instance Type** | db.t3.micro |
| **Engine** | MySQL 8.0 |
| **Storage** | 20 GB gp3 |
| **Multi-AZ** | No |
| **Backup Retention** | 7 days |

**Monthly Cost: $13.39**

A MySQL database instance stores product information, categories, and delivery charges. For a static catalog site where data changes infrequently, a full relational database is unnecessary — the data can be embedded directly in the application code or stored as JSON files.

**Pricing Calculation:**
- Instance: $0.017/hour × 730 hours = $12.41
- Storage: $0.0912/GB × 20 GB × 0.5 (estimated gp3 rate for RDS) = $0.98 (approximate)
- Monthly total: **$13.39**

### Networking - NAT Gateway

| Property | Value |
|----------|-------|
| **NAT Gateways** | 1 |
| **Data Processed** | ~5 GB/month |

**Monthly Cost: $33.58**

A NAT Gateway enables instances in private subnets to access the internet for package updates, API calls, and dependency downloads. This is the single most expensive component relative to its utility for this workload.

**Pricing Calculation:**
- Hourly charge: $0.045/hour × 730 hours = $32.85
- Data processing: $0.045/GB × 5 GB = $0.23
- Monthly total: **$33.58**

### Networking - Elastic IP

| Property | Value |
|----------|-------|
| **Elastic IPs** | 1 |
| **Associated** | Yes (to NAT Gateway or EC2) |

**Monthly Cost: $3.65**

An Elastic IP provides a static public IP address. As of February 2024, AWS charges for all public IPv4 addresses.

**Pricing Calculation:**
- Rate: $0.005/hour × 730 hours = **$3.65**

### Monitoring - CloudWatch

| Property | Value |
|----------|-------|
| **Metrics** | Basic (5-minute intervals) |
| **Log Groups** | 2 (application, system) |
| **Log Ingestion** | ~2 GB/month |
| **Log Storage** | ~5 GB (retained) |

**Monthly Cost: $3.68**

Basic CloudWatch monitoring for EC2 metrics and application/system logs.

**Pricing Calculation:**
- Basic metrics: Free (included with EC2)
- Log ingestion: $0.67/GB × 2 GB = $1.34
- Log storage: $0.033/GB × 5 GB = $0.17
- 2 custom metrics: $0.30 × 2 = $0.60
- 1 dashboard: $3.00 × 0 (first 3 free) = $0.00
- 1 alarm: $0.10 × 1 = $0.10
- Estimated API calls and misc: ~$1.47
- Monthly total: **$3.68**

## Total Monthly Cost Summary

| Component | Monthly Cost |
|-----------|-------------|
| EC2 (t3.medium, always-on) | $30.37 |
| EBS (50 GB gp3) | $4.56 |
| Application Load Balancer | $22.27 |
| RDS MySQL (db.t3.micro) | $13.39 |
| NAT Gateway | $33.58 |
| Elastic IP | $3.65 |
| CloudWatch Monitoring | $3.68 |
| **Total** | **$111.50** |

> **Note:** Actual costs may vary slightly based on data transfer volumes, API call frequency, and regional pricing updates. The total estimate range is **$110–$150/month** depending on usage patterns. This estimate uses conservative assumptions and On-Demand pricing with no Reserved Instance discounts.

## Annual Cost Projection

| Period | Cost |
|--------|------|
| Monthly | $111.50 |
| Quarterly | $334.50 |
| Annual | $1,338.00 |

## Key Inefficiencies

1. **Always-on compute**: The EC2 instance runs 24/7 even when no users are accessing the site, paying for idle capacity during off-peak hours.
2. **Over-provisioned resources**: A t3.medium (4 GB RAM) is excessive for serving static content to a few thousand monthly visitors.
3. **Unnecessary database**: Product data that changes weekly or monthly doesn't require a running database instance.
4. **NAT Gateway overhead**: The highest single cost component, providing minimal value for this workload type.
5. **No auto-scaling**: Fixed capacity cannot respond to traffic spikes, yet you pay for peak-ready resources constantly.
6. **Manual maintenance**: OS patching, security updates, and server maintenance add hidden operational costs beyond the AWS bill.
