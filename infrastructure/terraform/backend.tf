# =============================================================================
# The Aanchar Hub - Terraform Backend Configuration
# =============================================================================
# Uncomment the backend block below to store Terraform state in S3.
# This is recommended for team collaboration and CI/CD pipelines.
#
# Before enabling, create the S3 bucket and DynamoDB table:
#
#   aws s3api create-bucket \
#     --bucket the-aanchar-hub-terraform-state \
#     --region ap-south-1 \
#     --create-bucket-configuration LocationConstraint=ap-south-1
#
#   aws s3api put-bucket-versioning \
#     --bucket the-aanchar-hub-terraform-state \
#     --versioning-configuration Status=Enabled
#
#   aws s3api put-bucket-encryption \
#     --bucket the-aanchar-hub-terraform-state \
#     --server-side-encryption-configuration '{
#       "Rules": [{"ApplyServerSideEncryptionByDefault": {"SSEAlgorithm": "AES256"}}]
#     }'
#
#   aws dynamodb create-table \
#     --table-name the-aanchar-hub-terraform-locks \
#     --attribute-definitions AttributeName=LockID,AttributeType=S \
#     --key-schema AttributeName=LockID,KeyType=HASH \
#     --billing-mode PAY_PER_REQUEST \
#     --region ap-south-1
# =============================================================================

# terraform {
#   backend "s3" {
#     bucket         = "the-aanchar-hub-terraform-state"
#     key            = "production/terraform.tfstate"
#     region         = "ap-south-1"
#     encrypt        = true
#     dynamodb_table = "the-aanchar-hub-terraform-locks"
#   }
# }
