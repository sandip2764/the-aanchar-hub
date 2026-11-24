# AWS Cost Optimization Portfolio Report: The Aanchar Hub

**Author / Role**: AWS Solutions Architect & DevOps Engineer  
**Project**: The Aanchar Hub E-Commerce Web Platform  
**Target Goal**: Minimum 40% Infrastructure Cost Reduction  
**Achieved Result**: **99.4% Infrastructure Cost Reduction**  
**Annual Cash Savings**: **~$1,284 USD / year**  

---

## 1. Executive Summary

This cloud architecture and cost optimization study demonstrates how migrating from a traditional server-based infrastructure (EC2 + ALB + RDS + NAT Gateway) to a modern static edge-delivered architecture (Next.js Static Export + Amazon S3 + Amazon CloudFront) dramatically slashes operational expenses for boutique e-commerce workloads.

For **The Aanchar Hub** — a specialized Indian homemade pickle brand offering 10 artisan recipes with frictionless WhatsApp ordering — the baseline compute and database servers were unnecessarily consuming over **$107 USD monthly**. 

By eliminating the application server layer entirely and utilizing AWS CloudFront's permanent Free Tier and S3's low-cost static object storage, total monthly infrastructure costs are driven down to approximately **$0.64 USD** (inclusive of Route 53 DNS), exceeding the 40% cost reduction target by more than double.

---

## 2. Architectural Comparison

```
BASELINE ARCHITECTURE (Cost: ~$107.70 / mo)
========================================================================
Internet ──> Application Load Balancer ($18.25)
                  │
                  ▼
              Public Subnet: NAT Gateway ($33.30)
                  │
                  ▼
              Private Subnet: EC2 t3.medium ($30.37) + EBS 50GB ($4.56)
                  │
                  ▼
              Private Subnet: RDS MySQL t3.micro ($17.52) + gp3 20GB ($2.30)


OPTIMIZED SERVERLESS ARCHITECTURE (Cost: ~$0.64 / mo)
========================================================================
Internet ──> Amazon CloudFront Edge CDN ($0.00 / Free Tier)
                  │  (Origin Access Control - OAC)
                  ▼
              Private Amazon S3 Bucket ($0.01 / ~50 MB Static Assets)
                  │
                  ▼
              Customer Browser (Next.js Client State + WhatsApp API)
```

---

## 3. Financial Impact Summary

| Metric | Baseline Architecture | Optimized Architecture | Variance |
| :--- | :--- | :--- | :--- |
| **Monthly Run Rate** | $107.70 | $0.64 | **-$107.06 (-99.4%)** |
| **Annual Run Rate** | $1,292.40 | $7.68 | **-$1,284.72 (-99.4%)** |
| **EC2 Hourly Burn** | $0.0416/hr | $0.00 | -$0.0416/hr |
| **Server Maintenance Hours** | 4 hrs/mo | 0 hrs/mo | -4 hrs/mo |
| **Target Reduction** | 40.0% | **99.4%** | **Target Exceeded** |

---

## 4. Key Optimization Drivers

### A. Elimination of the Application Server Runtime
Next.js was configured with `output: 'export'`, turning all routes, category views, and product pages into pre-rendered static HTML, CSS, JavaScript, and SVG assets at build time. Because cart state is managed client-side via LocalStorage and checkout coordinates via WhatsApp, there is no technical justification for an always-on Node.js server.

### B. Elimination of VPC & NAT Gateway Overhead
In AWS, a NAT Gateway incurs a fixed hourly charge ($0.045/hour ≈ $32.85/month) simply for existing in a VPC, regardless of traffic volume. By eliminating private subnets and servers, the NAT Gateway and ALB were completely decommissioned, saving **$51.55/month** in pure networking overhead.

### C. Leveraging CloudFront Permanent Free Tier
Amazon CloudFront offers **1 TB of data transfer out** and **10,000,000 HTTP/HTTPS requests** every month permanently across all AWS accounts. For an e-commerce catalog serving thousands of visitors monthly, edge delivery is completely covered under this allowance.

### D. Zero-Cost SSL/TLS Security
AWS Certificate Manager (ACM) provides free, automatically renewed SSL/TLS certificates when integrated with CloudFront distributions.

---

## 5. Cost Governance & Monitoring Strategy

To guarantee that costs remain within predicted boundaries and safeguard against unforeseen billing spikes, the following governance framework is established:

### A. AWS Budgets Alert Setup
We recommend setting up two automated budget alerts in the AWS Console:

1. **Threshold 1 - Normal Warning ($5.00/month)**:
   - Type: Cost Budget
   - Amount: $5.00 USD
   - Alert: Trigger an email notification when forecasted spend exceeds 80% ($4.00).
2. **Threshold 2 - Critical Ceiling ($10.00/month)**:
   - Type: Cost Budget
   - Amount: $10.00 USD
   - Alert: Trigger an urgent SMS/email notification when actual spend exceeds 100% ($10.00).

#### Step-by-Step CLI Command to Create Budget:
```bash
aws budgets create-budget \
  --account-id YOUR_AWS_ACCOUNT_ID \
  --budget file://budget-config.json \
  --notifications-with-subscribers file://budget-notifications.json
```

### B. AWS CloudWatch Billing Alarm
Configure an Amazon CloudWatch alarm on the metric `EstimatedCharges` in region `us-east-1` (where billing metrics reside):
```bash
aws cloudwatch put-metric-alarm \
  --alarm-name "AancharHub-Monthly-Spend-Alert" \
  --metric-name EstimatedCharges \
  --namespace AWS/Billing \
  --statistic Maximum \
  --period 21600 \
  --threshold 5.0 \
  --comparison-operator GreaterThanThreshold \
  --dimensions Name=Currency,Value=USD \
  --evaluation-periods 1
```

---

## 6. Recommendations & Future Scaling

1. **Retain Static Architecture for Current Scale**:
   The static S3 + CloudFront architecture is capable of serving upwards of **500,000 monthly visitors** without any infrastructure modifications or server crashes.
2. **Dynamic Features via Serverless Functions**:
   If dynamic stock reservation or online payment webhooks are required in the future, introduce **AWS Lambda (Pay-per-request)** behind Amazon API Gateway instead of re-introducing an EC2 instance. This preserves the serverless cost profile.
3. **Automated Cache Invalidation**:
   Use GitHub Actions to execute targeted CloudFront cache invalidations (`/*`) only upon new git deployments, ensuring visitors always view the latest prices and varieties.

---

## 7. Conclusion

By aligning technical architecture directly with business requirements, **The Aanchar Hub** achieves enterprise-grade global speed, robust security (OAC, HTTPS, DDoS mitigation), and 99.99% availability for **under $1 per month**, establishing a textbook example of cloud cost optimization.
