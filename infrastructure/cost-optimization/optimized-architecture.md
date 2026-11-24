# Optimized Architecture - Static S3 + CloudFront Deployment

## Overview

This document describes the optimized serverless architecture for The Aanchar Hub e-commerce website. By leveraging Next.js static export with AWS S3 and CloudFront, we eliminate all server-side infrastructure in favor of a fully managed, pay-per-use content delivery model.

## Architecture Components

### Storage - Amazon S3 Standard

| Property | Value |
|----------|-------|
| **Storage Class** | S3 Standard |
| **Estimated Size** | ~50 MB |
| **Requests** | ~10,000 GET/month |
| **Data Transfer** | Via CloudFront (no direct S3 egress) |

**Monthly Cost: $0.01**

S3 Standard stores the statically exported Next.js site, including HTML pages, CSS, JavaScript bundles, images, and other assets. With Origin Access Control (OAC), all traffic flows through CloudFront — there is no direct public access to the S3 bucket.

**Pricing Calculation (ap-south-1):**
- Storage: $0.025/GB × 0.05 GB = $0.00125
- PUT requests (deployments, ~500/month): $0.005/1,000 × 0.5 = $0.0025
- GET requests (CloudFront origin fetches, ~10,000/month): $0.0004/1,000 × 10 = $0.004
- Monthly total: **~$0.01**

### CDN - Amazon CloudFront

| Property | Value |
|----------|-------|
| **Price Class** | PriceClass_200 (excludes South America & Australia) |
| **HTTP Version** | HTTP/2 and HTTP/3 |
| **SSL** | Default CloudFront certificate (free) |
| **Compression** | Gzip + Brotli enabled |
| **Estimated Requests** | ~25,000/month |
| **Estimated Data Transfer** | ~12.5 GB/month |

**Monthly Cost: $1.37**

CloudFront serves as the global CDN, providing low-latency access, automatic HTTPS, DDoS protection (AWS Shield Standard, included free), and edge caching. With a default TTL of 86400 seconds (24 hours) and aggressive caching for static assets, origin fetches are minimal.

**Pricing Calculation:**
- Data transfer to internet (India region): $0.109/GB × 12.5 GB = $1.36
- HTTP requests: $0.0090/10,000 × 2.5 = $0.01 (estimated, rounded)
- Monthly total: **~$1.37**

**Traffic Assumptions:**
- 5,000 visitors/month × 5 pages/visit = 25,000 page views
- Average page size after compression: ~500 KB
- Total transfer: 25,000 × 500 KB = 12.5 GB

### DNS - Amazon Route53 (Optional)

| Property | Value |
|----------|-------|
| **Hosted Zones** | 1 |
| **Queries** | ~25,000/month |

**Monthly Cost: $0.51 (only if using custom domain)**

Route53 provides authoritative DNS with built-in health checking and global anycast routing. This is only needed if you use a custom domain name instead of the default CloudFront URL.

**Pricing Calculation:**
- Hosted zone: $0.50/month
- Queries: $0.40/million × 0.025 million = $0.01
- Monthly total: **~$0.51**

### CI/CD - GitHub Actions

| Property | Value |
|----------|-------|
| **Plan** | Free tier |
| **Build Minutes** | ~50/month (estimated) |
| **Free Allowance** | 2,000 minutes/month |

**Monthly Cost: $0.00**

GitHub Actions handles the entire CI/CD pipeline, including building the Next.js static site and deploying to S3 with CloudFront cache invalidation. The free tier provides 2,000 minutes/month of build time on ubuntu-latest runners, far exceeding our needs.

### SSL Certificate - AWS Certificate Manager (ACM)

| Property | Value |
|----------|-------|
| **Certificates** | 1 (if custom domain used) |
| **Auto-Renewal** | Yes |

**Monthly Cost: $0.00**

ACM provides free public SSL/TLS certificates for use with AWS services. Certificates auto-renew and require no manual intervention.

## Total Monthly Cost Summary

### Without Custom Domain

| Component | Monthly Cost |
|-----------|-------------|
| S3 Standard (~50 MB) | $0.01 |
| CloudFront (PriceClass_200) | $1.37 |
| GitHub Actions (free tier) | $0.00 |
| **Total** | **$1.38** |

### With Custom Domain

| Component | Monthly Cost |
|-----------|-------------|
| S3 Standard (~50 MB) | $0.01 |
| CloudFront (PriceClass_200) | $1.37 |
| Route53 Hosted Zone | $0.51 |
| ACM Certificate | $0.00 |
| GitHub Actions (free tier) | $0.00 |
| **Total** | **$1.89** |

## Annual Cost Projection

| Period | Without Domain | With Domain |
|--------|---------------|-------------|
| Monthly | $1.38 | $1.89 |
| Quarterly | $4.14 | $5.67 |
| Annual | $16.56 | $22.68 |

## Key Advantages

1. **Near-zero compute costs**: No servers to run means you only pay for storage and data transfer at fractional rates.
2. **Automatic scaling**: CloudFront and S3 scale to handle any traffic level without configuration changes — from 10 to 10 million visitors.
3. **Global performance**: CloudFront's 400+ edge locations deliver content with sub-100ms latency worldwide.
4. **Zero maintenance**: No OS patching, no security updates, no server monitoring. AWS manages all infrastructure.
5. **Built-in security**: AWS Shield Standard (free DDoS protection), HTTPS enforcement, Origin Access Control, and S3 bucket encryption.
6. **High availability**: CloudFront provides 99.9% SLA; S3 provides 99.99% availability and 99.999999999% (11 nines) durability.
7. **Pay-per-use**: Costs scale linearly with actual traffic rather than being fixed at a provisioned capacity level.

## Scaling Characteristics

| Monthly Visitors | Estimated Monthly Cost |
|-----------------|----------------------|
| 1,000 | ~$0.50 |
| 5,000 | ~$1.89 |
| 10,000 | ~$3.50 |
| 50,000 | ~$15.00 |
| 100,000 | ~$28.00 |
| 500,000 | ~$130.00 |

Even at 500,000 monthly visitors, the static architecture remains more cost-effective than the baseline server architecture serving 5,000 visitors.
