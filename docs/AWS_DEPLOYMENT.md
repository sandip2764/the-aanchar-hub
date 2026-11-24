# AWS Deployment Guide: The Aanchar Hub

This comprehensive guide covers deploying **The Aanchar Hub** to Amazon Web Services using Terraform Infrastructure as Code (IaC) and automated GitHub Actions CI/CD with secure OpenID Connect (OIDC).

---

## 1. Prerequisites

Before beginning deployment, ensure you have:
1. An active **AWS Account** with administrative permissions.
2. **AWS CLI v2** installed and configured (`aws configure`).
3. **Terraform** (`>= 1.5.0`) installed locally.
4. **Node.js LTS** (`>= 20.x`) and `npm` installed.
5. A **GitHub Repository** hosting the codebase.

---

## 2. Step 1: Provision Infrastructure with Terraform

The Terraform templates are located in `infrastructure/terraform/`.

```bash
cd infrastructure/terraform

# Initialize Terraform providers
terraform init

# Review planned infrastructure changes
terraform plan -var="project_name=the-aanchar-hub" -var="environment=production"

# Apply and provision S3, CloudFront, and OAC
terraform apply -auto-approve
```

### Key Terraform Outputs
After successful execution, Terraform outputs:
- `s3_bucket_name`: The private bucket storing static files (e.g. `the-aanchar-hub-production-assets-XXXXX`).
- `cloudfront_distribution_id`: The ID used for cache invalidation.
- `cloudfront_domain_name`: The live URL (e.g. `d123456abcdef8.cloudfront.net`).

---

## 3. Step 2: Configure GitHub Actions OIDC Authentication

To avoid storing long-lived AWS Access Keys in GitHub Secrets, use **AWS OpenID Connect (OIDC)**:

### A. Create IAM Role in AWS
1. Go to **AWS IAM Console** → **Identity Providers** → **Add Provider**.
2. Select **OpenID Connect**.
   - Provider URL: `https://token.actions.githubusercontent.com`
   - Audience: `sts.amazonaws.com`
3. Create an IAM Role for GitHub Actions:
   - Trust Policy:
     ```json
     {
       "Version": "2012-10-17",
       "Statement": [
         {
           "Effect": "Allow",
           "Principal": {
             "Federated": "arn:aws:iam::YOUR_ACCOUNT_ID:oidc-provider/token.actions.githubusercontent.com"
           },
           "Action": "sts:AssumeRoleWithWebIdentity",
           "Condition": {
             "StringEquals": {
               "token.actions.githubusercontent.com:aud": "sts.amazonaws.com"
             },
             "StringLike": {
               "token.actions.githubusercontent.com:sub": "repo:YOUR_GITHUB_USERNAME/the-aanchar-hub:*"
             }
           }
         }
       ]
     }
     ```
4. Attach an inline policy granting S3 sync and CloudFront invalidation:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Effect": "Allow",
         "Action": ["s3:PutObject", "s3:GetObject", "s3:ListBucket", "s3:DeleteObject"],
         "Resource": [
           "arn:aws:s3:::YOUR_BUCKET_NAME",
           "arn:aws:s3:::YOUR_BUCKET_NAME/*"
         ]
       },
       {
         "Effect": "Allow",
         "Action": ["cloudfront:CreateInvalidation"],
         "Resource": "arn:aws:cloudfront::YOUR_ACCOUNT_ID:distribution/YOUR_DIST_ID"
       }
     ]
   }
   ```

### B. Add Secrets & Variables to GitHub
In your GitHub Repository → **Settings** → **Secrets and variables** → **Actions**:

- **Secrets**:
  - `AWS_ROLE_ARN`: `arn:aws:iam::YOUR_ACCOUNT_ID:role/GitHubActionsDeploymentRole`
- **Variables**:
  - `AWS_REGION`: `ap-south-1`
  - `S3_BUCKET`: The bucket name from Terraform output
  - `CLOUDFRONT_DISTRIBUTION_ID`: The distribution ID from Terraform output

---

## 4. Step 3: Trigger Automated Build and Deployment

Every push to the `main` branch triggers `.github/workflows/deploy.yml`:
1. Checks out repository.
2. Installs dependencies (`npm ci`).
3. Compiles Next.js static export (`npm run build`), generating static assets in `out/`.
4. Authenticates to AWS via OIDC.
5. Syncs `out/` to the private S3 bucket (`aws s3 sync out/ s3://$S3_BUCKET --delete`).
6. Creates a CloudFront cache invalidation (`aws cloudfront create-invalidation --distribution-id $DIST_ID --paths "/*"`).

---

## 5. Step 4: Optional Custom Domain Setup (Route 53 + ACM)

If you own a custom domain (e.g. `theaancharhub.com`):
1. In `infrastructure/terraform/variables.tf`, set `domain_name = "theaancharhub.com"`.
2. Ensure an ACM certificate is requested in region `us-east-1` (required by CloudFront).
3. Apply Terraform:
   ```bash
   terraform apply -var="domain_name=theaancharhub.com"
   ```
4. Route 53 will automatically create Alias records pointing to the CloudFront distribution.
