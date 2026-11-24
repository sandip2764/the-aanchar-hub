# =============================================================================
# The Aanchar Hub - Terraform Variables
# =============================================================================

variable "project_name" {
  description = "Name of the project, used for resource naming and tagging"
  type        = string
  default     = "the-aanchar-hub"

  validation {
    condition     = can(regex("^[a-z0-9-]+$", var.project_name))
    error_message = "Project name must contain only lowercase letters, numbers, and hyphens."
  }
}

variable "environment" {
  description = "Deployment environment (e.g., production, staging)"
  type        = string
  default     = "production"

  validation {
    condition     = contains(["production", "staging", "development"], var.environment)
    error_message = "Environment must be one of: production, staging, development."
  }
}

variable "aws_region" {
  description = "AWS region for primary resource deployment"
  type        = string
  default     = "ap-south-1"
}

variable "domain_name" {
  description = "Custom domain name for the website (leave empty to use CloudFront default domain)"
  type        = string
  default     = ""
}

variable "tags" {
  description = "Additional tags to apply to all resources"
  type        = map(string)
  default = {
    Project   = "TheAancharHub"
    ManagedBy = "terraform"
  }
}
