# AWS Interview Questions and Answers

General AWS concepts, from core services to architecture. For a DynamoDB deep dive, see [dynamodb.md](./dynamodb.md). Cloud security concepts that are not AWS-specific are in the [Application Security guide](../security/README.md).

## Table of Contents

- [Basic Level](#basic-level)
  - [1. What is AWS?](#1-what-is-aws)
  - [2. What are the main AWS service categories?](#2-what-are-the-main-aws-service-categories)
  - [3. What is EC2?](#3-what-is-ec2)
  - [4. What are the EC2 instance families?](#4-what-are-the-ec2-instance-families)
  - [5. What are the EC2 purchasing options?](#5-what-are-the-ec2-purchasing-options)
  - [6. What is S3?](#6-what-is-s3)
  - [7. What are S3 storage classes?](#7-what-are-s3-storage-classes)
  - [8. How do you secure data in S3?](#8-how-do-you-secure-data-in-s3)
  - [9. What is IAM?](#9-what-is-iam)
  - [10. How does IAM evaluate permissions?](#10-how-does-iam-evaluate-permissions)
  - [11. What is an IAM role and when should you use it?](#11-what-is-an-iam-role-and-when-should-you-use-it)
  - [12. What is the difference between a Region and an Availability Zone?](#12-what-is-the-difference-between-a-region-and-an-availability-zone)
  - [13. What is a VPC?](#13-what-is-a-vpc)
  - [14. What is the difference between public and private subnets, Internet Gateway and NAT Gateway?](#14-what-is-the-difference-between-public-and-private-subnets-internet-gateway-and-nat-gateway)
  - [15. What is the difference between Security Groups and Network ACLs?](#15-what-is-the-difference-between-security-groups-and-network-acls)
  - [16. What is an AMI?](#16-what-is-an-ami)
  - [17. What is EBS?](#17-what-is-ebs)
  - [18. What is the difference between EBS and Instance Store?](#18-what-is-the-difference-between-ebs-and-instance-store)
- [Intermediate Level](#intermediate-level)
  - [19. What is AWS Lambda and when is it a good fit?](#19-what-is-aws-lambda-and-when-is-it-a-good-fit)
  - [20. What are the main Lambda limits?](#20-what-are-the-main-lambda-limits)
  - [21. What is a Lambda cold start and how do you control concurrency?](#21-what-is-a-lambda-cold-start-and-how-do-you-control-concurrency)
  - [22. How is Lambda invoked, and how do retries work?](#22-how-is-lambda-invoked-and-how-do-retries-work)
  - [23. What is RDS?](#23-what-is-rds)
  - [24. What is the difference between RDS Multi-AZ and Read Replicas?](#24-what-is-the-difference-between-rds-multi-az-and-read-replicas)
  - [25. What is CloudFormation?](#25-what-is-cloudformation)
  - [26. What is CloudWatch?](#26-what-is-cloudwatch)
  - [27. What are the Elastic Load Balancer types?](#27-what-are-the-elastic-load-balancer-types)
  - [28. What is EC2 Auto Scaling?](#28-what-is-ec2-auto-scaling)
  - [29. What is Route 53?](#29-what-is-route-53)
  - [30. What is CloudFront?](#30-what-is-cloudfront)
  - [31. What is Elastic Beanstalk?](#31-what-is-elastic-beanstalk)
  - [32. What is SNS?](#32-what-is-sns)
  - [33. What is SQS?](#33-what-is-sqs)
  - [34. What is the difference between SNS and SQS, and what is fan-out?](#34-what-is-the-difference-between-sns-and-sqs-and-what-is-fan-out)
  - [35. What is EventBridge?](#35-what-is-eventbridge)
  - [36. What is API Gateway?](#36-what-is-api-gateway)
  - [37. What are VPC endpoints?](#37-what-are-vpc-endpoints)
- [Advanced Level](#advanced-level)
  - [38. What is the AWS Well-Architected Framework?](#38-what-is-the-aws-well-architected-framework)
  - [39. What is the difference between ECS and EKS?](#39-what-is-the-difference-between-ecs-and-eks)
  - [40. What is AWS Fargate?](#40-what-is-aws-fargate)
  - [41. What is the difference between Secrets Manager and SSM Parameter Store?](#41-what-is-the-difference-between-secrets-manager-and-ssm-parameter-store)
  - [42. What is KMS?](#42-what-is-kms)
  - [43. What is AWS Organizations and what are SCPs?](#43-what-is-aws-organizations-and-what-are-scps)
  - [44. What is the difference between CloudTrail, Config and CloudWatch?](#44-what-is-the-difference-between-cloudtrail-config-and-cloudwatch)
  - [45. What are the disaster recovery strategies in AWS?](#45-what-are-the-disaster-recovery-strategies-in-aws)
  - [46. How does S3 replication work?](#46-how-does-s3-replication-work)
  - [47. What is AWS Step Functions?](#47-what-is-aws-step-functions)
  - [48. What are the best practices for AWS security?](#48-what-are-the-best-practices-for-aws-security)
  - [49. How do you optimize AWS costs?](#49-how-do-you-optimize-aws-costs)
  - [50. What is the difference between Site-to-Site VPN and Direct Connect?](#50-what-is-the-difference-between-site-to-site-vpn-and-direct-connect)
  - [51. What is AWS Transit Gateway?](#51-what-is-aws-transit-gateway)
  - [52. What is Amazon Aurora?](#52-what-is-amazon-aurora)
  - [53. What is AWS Glue?](#53-what-is-aws-glue)
  - [54. What is the shared responsibility model?](#54-what-is-the-shared-responsibility-model)
  - [55. How would you design a highly available web application on AWS?](#55-how-would-you-design-a-highly-available-web-application-on-aws)

## Basic Level

### 1. What is AWS?

Amazon Web Services (AWS) is a cloud platform that provides on-demand compute, storage, databases, networking, security, analytics and many other services, billed by usage. It offers IaaS (EC2), PaaS-style (Elastic Beanstalk, RDS) and serverless (Lambda, DynamoDB) building blocks.

### 2. What are the main AWS service categories?

- **Compute**: EC2, Lambda, ECS, EKS, Fargate, Elastic Beanstalk
- **Storage**: S3, EBS, EFS, S3 Glacier storage classes
- **Database**: RDS, Aurora, DynamoDB, ElastiCache, Redshift
- **Networking**: VPC, Route 53, CloudFront, API Gateway, ELB
- **Security**: IAM, KMS, Secrets Manager, WAF, GuardDuty
- **Management**: CloudWatch, CloudFormation, CloudTrail, Config
- **Analytics**: Athena, EMR, Kinesis, Glue
- **Developer tools**: CodePipeline, CodeBuild, CodeDeploy

### 3. What is EC2?

EC2 (Elastic Compute Cloud) provides resizable virtual servers (instances). You choose the AMI, instance type, storage, network and security settings, and pay per second (Linux) for running time.

### 4. What are the EC2 instance families?

The letter indicates the family and the number indicates the generation. Newer generations generally give better price/performance. Graviton (Arm) variants have a `g` suffix, such as `m7g`.

| Family | Examples | Use |
|--------|----------|-----|
| General purpose | T, M | Balanced CPU, memory, network. T is burstable |
| Compute optimized | C | CPU-bound work, batch, game servers |
| Memory optimized | R, X | In-memory databases and caches |
| Storage optimized | I, D | High IOPS or high sequential throughput on local disks |
| Accelerated computing | P, G, Inf, Trn | GPU and ML accelerators |

### 5. What are the EC2 purchasing options?

- **On-Demand**: pay per second, no commitment.
- **Savings Plans / Reserved Instances**: 1 or 3 year commitment for a discount. Compute Savings Plans apply across instance families, Regions, Fargate and Lambda.
- **Spot Instances**: unused capacity at a deep discount. AWS can reclaim it with a 2-minute warning. Use for stateless, fault-tolerant work.
- **Dedicated Hosts / Instances**: physical isolation, for licensing or compliance.

### 6. What is S3?

S3 (Simple Storage Service) is object storage. Data is stored as objects (up to 5 TB each) in buckets, addressed by key. S3 is designed for 99.999999999% (11 nines) durability. Since December 2020, S3 provides strong read-after-write consistency for all operations.

### 7. What are S3 storage classes?

| Class | Use |
|-------|-----|
| Standard | Frequently accessed data |
| Intelligent-Tiering | Unknown or changing access patterns. Moves objects between tiers automatically |
| Standard-IA | Infrequent access, multi-AZ, retrieval fee |
| One Zone-IA | Infrequent access, single AZ, re-creatable data |
| Glacier Instant Retrieval | Archive with millisecond access |
| Glacier Flexible Retrieval | Archive, retrieval in minutes to hours |
| Glacier Deep Archive | Cheapest, retrieval within hours (12 h or more) |

Use lifecycle rules to transition or expire objects automatically.

### 8. How do you secure data in S3?

- Keep **Block Public Access** enabled (on by default for new buckets).
- Use IAM and bucket policies for access. ACLs are disabled by default on new buckets (Object Ownership: bucket owner enforced).
- Encrypt at rest. New objects are encrypted with SSE-S3 by default. Use SSE-KMS for key-level control and audit.
- Enforce TLS with a bucket policy condition on `aws:SecureTransport`.
- Share objects temporarily with presigned URLs instead of making them public.
- Enable versioning (and MFA Delete or Object Lock where needed), plus access logging or CloudTrail data events.

```bash
aws s3 presign s3://my-bucket/report.pdf --expires-in 900
```

### 9. What is IAM?

IAM (Identity and Access Management) controls who can do what in AWS. It is global and free.

- **Users**: long-lived identities for people or apps (prefer IAM Identity Center for people).
- **Groups**: collections of users.
- **Roles**: identities assumed temporarily, with no long-term credentials.
- **Policies**: JSON documents that allow or deny actions on resources.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::my-bucket/reports/*"
    }
  ]
}
```

### 10. How does IAM evaluate permissions?

1. Everything is denied by default.
2. An explicit `Deny` in any applicable policy always wins.
3. Otherwise, an `Allow` is required.

For a request to succeed it must also pass any applicable Organizations SCP, permissions boundary and session policy. Identity-based and resource-based policies in the same account are combined (either can allow). For cross-account access, both the identity policy and the resource policy must allow.

### 11. What is an IAM role and when should you use it?

A role is an identity with permissions and a trust policy that says who may assume it. Assuming a role through STS returns temporary credentials.

Use roles for:

- EC2, ECS tasks, Lambda and other services that call AWS APIs (instance profile or execution role) instead of embedding access keys.
- Cross-account access.
- Federation (SSO, OIDC such as GitHub Actions).

### 12. What is the difference between a Region and an Availability Zone?

- **Region**: a geographic area with multiple isolated AZs, such as `us-east-1`.
- **Availability Zone (AZ)**: one or more data centers in a Region with independent power, cooling and networking, connected by low-latency links.

Deploy across at least two AZs for high availability. Use multiple Regions for disaster recovery or latency.

### 13. What is a VPC?

A VPC (Virtual Private Cloud) is a logically isolated virtual network in a Region. You define the IP range (CIDR), subnets (each in one AZ), route tables, gateways, security groups and network ACLs.

### 14. What is the difference between public and private subnets, Internet Gateway and NAT Gateway?

- A **public subnet** has a route to an **Internet Gateway** (IGW) and its instances have public IPs.
- A **private subnet** has no direct route to the IGW. Outbound internet access goes through a **NAT Gateway** placed in a public subnet.
- A NAT Gateway is zonal. Create one per AZ for resilience, and use VPC endpoints to avoid NAT data processing charges for AWS services such as S3.

### 15. What is the difference between Security Groups and Network ACLs?

| Feature | Security Group | Network ACL |
|---------|----------------|-------------|
| Level | Elastic network interface (instance) | Subnet |
| State | Stateful | Stateless |
| Rules | Allow only | Allow and deny |
| Evaluation | All rules evaluated | Numbered rules in order, first match wins |
| Default | Deny all inbound, allow all outbound | Default NACL allows all |

### 16. What is an AMI?

An AMI (Amazon Machine Image) is a template used to launch instances. It contains a root volume snapshot (OS, software, configuration), launch permissions and block device mappings. AMIs are Region-specific and can be copied across Regions and shared across accounts.

### 17. What is EBS?

EBS (Elastic Block Store) provides network-attached block volumes for EC2.

- Each volume lives in one AZ and is replicated within that AZ.
- Snapshots are stored in S3 (managed by AWS) and can be copied across Regions.
- Volume types: `gp3` (general SSD, IOPS and throughput set independently of size), `io2` (provisioned IOPS), `st1`/`sc1` (HDD).
- The root volume is deleted on termination by default. Other volumes persist unless configured otherwise.

### 18. What is the difference between EBS and Instance Store?

| Feature | EBS | Instance Store |
|---------|-----|----------------|
| Persistence | Survives stop and start | Lost on stop, terminate or host failure |
| Attachment | Network, can be detached and reattached | Physically attached to the host |
| Performance | Up to provisioned limits | Very high local IOPS |
| Cost | Billed separately | Included in the instance price |
| Use | Boot volumes, databases | Caches, buffers, scratch data |

## Intermediate Level

### 19. What is AWS Lambda and when is it a good fit?

Lambda runs code in response to events without managing servers. You pay per request and per millisecond of execution time (scaled by memory).

Good fit: event-driven processing (S3, SQS, DynamoDB Streams), APIs behind API Gateway or function URLs, scheduled jobs, glue between services, spiky or low-volume workloads.

Poor fit: processes longer than 15 minutes, steady high-throughput workloads where containers or EC2 are cheaper, workloads needing persistent connections or specialized hardware.

```python
def handler(event, context):
    # event shape depends on the trigger
    return {"statusCode": 200, "body": "ok"}
```

### 20. What are the main Lambda limits?

| Item | Limit |
|------|-------|
| Timeout | 15 minutes |
| Memory | 128 MB to 10,240 MB (CPU scales with memory) |
| Ephemeral storage (`/tmp`) | 512 MB to 10,240 MB |
| Package size | 50 MB zipped (direct upload), 250 MB unzipped, 10 GB container image |
| Concurrency | 1,000 concurrent executions per Region by default (adjustable) |
| Synchronous payload | 6 MB request and response |

Check the Lambda quotas page for current values, since some are adjustable.

### 21. What is a Lambda cold start and how do you control concurrency?

A cold start happens when Lambda creates a new execution environment: it downloads code, starts the runtime and runs initialization code. Later invocations reuse the warm environment.

Reduce impact by:

- Keeping packages small and moving heavy initialization out of the handler only when it is needed.
- **Provisioned concurrency**: keeps environments initialized (billed).
- **SnapStart**: restores from a snapshot (Java, and also Python and .NET on supported runtimes).
- Choosing faster runtimes and more memory.

Concurrency controls:

- **Reserved concurrency**: guarantees and caps a function's concurrency, which also protects downstream systems.
- **Account concurrency**: shared pool across functions in a Region.

### 22. How is Lambda invoked, and how do retries work?

- **Synchronous** (API Gateway, ALB, SDK `RequestResponse`): caller waits and handles errors and retries.
- **Asynchronous** (S3, SNS, EventBridge): Lambda queues the event and retries failures twice by default. Configure a dead-letter queue or an on-failure destination.
- **Event source mapping (polling)** (SQS, Kinesis, DynamoDB Streams): Lambda polls and sends batches. On failure the whole batch is retried unless you return partial batch responses.

Because delivery is at-least-once, handlers should be idempotent.

```python
def handler(event, context):
    failures = []
    for record in event["Records"]:
        try:
            process(record)
        except Exception:
            failures.append({"itemIdentifier": record["messageId"]})
    return {"batchItemFailures": failures}  # needs ReportBatchItemFailures enabled
```

### 23. What is RDS?

RDS (Relational Database Service) is a managed relational database service. It supports Aurora, MySQL, PostgreSQL, MariaDB, Oracle and SQL Server. AWS handles provisioning, patching, backups, and failover. You still manage schema, queries, parameter tuning and access.

### 24. What is the difference between RDS Multi-AZ and Read Replicas?

| Feature | Multi-AZ | Read Replica |
|---------|----------|--------------|
| Purpose | High availability and failover | Read scaling |
| Replication | Synchronous | Asynchronous |
| Serves reads | No for the single-standby deployment. Yes for Multi-AZ DB clusters | Yes |
| Failover | Automatic, same endpoint | Manual promotion |
| Scope | Within a Region | Same or different Region |

Replicas can be promoted to standalone databases. Maximum replica counts depend on the engine, so check the RDS quotas.

### 25. What is CloudFormation?

CloudFormation is AWS's Infrastructure as Code service. You describe resources in a YAML or JSON template, and CloudFormation creates a **stack**, resolves dependencies, and rolls back on failure. Use **change sets** to preview updates and **drift detection** to find manual changes. AWS CDK synthesizes to CloudFormation.

```yaml
AWSTemplateFormatVersion: "2010-09-09"
Parameters:
  LatestAmiId:
    Type: AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>
    Default: /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64
Resources:
  AppBucket:
    Type: AWS::S3::Bucket
  AppInstance:
    Type: AWS::EC2::Instance
    Properties:
      ImageId: !Ref LatestAmiId
      InstanceType: t3.micro
```

### 26. What is CloudWatch?

CloudWatch is the monitoring service for AWS. It covers:

- **Metrics**: for example EC2 CPU. Memory and disk need the CloudWatch agent.
- **Logs**: collection, search with Logs Insights, metric filters.
- **Alarms**: trigger SNS, Auto Scaling or EC2 actions.
- **Dashboards**, and **EventBridge** (formerly CloudWatch Events) for event routing.

### 27. What are the Elastic Load Balancer types?

| Type | Layer | Use |
|------|-------|-----|
| Application Load Balancer (ALB) | 7 | HTTP/HTTPS, path and host routing, Lambda and container targets |
| Network Load Balancer (NLB) | 4 | TCP/UDP/TLS, very high throughput, static IPs |
| Gateway Load Balancer (GWLB) | 3 | Inline third-party virtual appliances (firewalls) |
| Classic Load Balancer | 4 and 7 | Legacy, do not use for new workloads |

### 28. What is EC2 Auto Scaling?

An Auto Scaling group (ASG) keeps a desired number of instances across AZs, built from a **launch template**, and replaces unhealthy ones.

Scaling policies:

- **Target tracking**: hold a metric near a target (for example 50% CPU). Usually the best default.
- **Step scaling**: scale by steps based on alarm breach size.
- **Scheduled**: scale at known times.
- **Predictive**: forecasts load from history.

### 29. What is Route 53?

Route 53 is AWS's DNS service with domain registration and health checks.

Routing policies: simple, weighted, latency, failover, geolocation, geoproximity, multi-value answer, and IP-based. **Alias records** point to AWS resources (ALB, CloudFront, S3 website) and work at the zone apex, unlike CNAMEs.

### 30. What is CloudFront?

CloudFront is a CDN that caches content at edge locations close to users. It reduces latency and origin load, and supports HTTPS, WAF, signed URLs and cookies.

- **Origins**: S3, ALB, EC2, API Gateway, any HTTP server.
- **Cache behavior**: cache policy (TTL, keys), origin request policy, path patterns.
- **S3 origins**: use **Origin Access Control (OAC)** to keep the bucket private. It replaces the older Origin Access Identity.
- **Edge compute**: **CloudFront Functions** for lightweight request and response rewriting, **Lambda@Edge** for heavier logic.
- **Invalidations** remove cached objects early. Prefer versioned file names.

RTMP distributions were discontinued in 2020.

### 31. What is Elastic Beanstalk?

Elastic Beanstalk is a PaaS that deploys an application package and provisions EC2, load balancer, Auto Scaling and monitoring for it. It supports several platforms (Node.js, Python, Java, .NET, PHP, Ruby, Go, Docker). Resources remain visible and configurable in your account.

### 32. What is SNS?

SNS (Simple Notification Service) is a pub/sub service. A publisher sends a message to a topic and SNS pushes it to all subscribers (SQS, Lambda, HTTP/S, email, SMS, mobile push, Firehose). Topics can be Standard or FIFO. Subscription filter policies deliver only matching messages.

### 33. What is SQS?

SQS (Simple Queue Service) is a managed message queue.

- **Standard**: nearly unlimited throughput, at-least-once delivery, best-effort ordering.
- **FIFO**: ordering within a message group and deduplication, with lower default throughput limits.

Key settings: **visibility timeout** (hide a message while it is processed), **long polling** (reduce empty receives), **dead-letter queue** (after `maxReceiveCount` failures), message retention up to 14 days.

### 34. What is the difference between SNS and SQS, and what is fan-out?

| Feature | SNS | SQS |
|---------|-----|-----|
| Model | Pub/sub topic | Queue |
| Delivery | Pushes to subscribers | Consumers poll |
| Consumers per message | All subscribers | One consumer (competing consumers) |
| Storage | No queue to hold messages. Retries per protocol | Retained until processed or expired |

**Fan-out**: publish once to an SNS topic with several SQS queues subscribed. Each downstream service gets its own durable copy and processes it at its own pace.

### 35. What is EventBridge?

EventBridge is a serverless event bus. Events from AWS services, SaaS partners or your applications are matched by **rules** (event patterns) and routed to targets such as Lambda, SQS, Step Functions and API destinations. It also provides schedules (EventBridge Scheduler) and Pipes for point-to-point integrations. It is the successor of CloudWatch Events.

### 36. What is API Gateway?

API Gateway creates and manages APIs in front of backends such as Lambda, HTTP services and AWS services.

- **REST APIs**: full feature set (usage plans, API keys, request validation, caching, WAF).
- **HTTP APIs**: cheaper and lower latency, fewer features. Supports JWT authorizers.
- **WebSocket APIs**: two-way communication.

Features include authorizers (IAM, Cognito, Lambda), throttling, stages and custom domains.

### 37. What are VPC endpoints?

VPC endpoints let resources in a VPC reach AWS services privately, without an internet gateway or NAT.

- **Gateway endpoints**: S3 and DynamoDB only. Free. Implemented as route table entries.
- **Interface endpoints** (AWS PrivateLink): an ENI with a private IP in your subnet, for most other services and for your own services. Billed hourly plus data.

## Advanced Level

### 38. What is the AWS Well-Architected Framework?

A set of best practices and review questions organized in six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization and Sustainability. The AWS Well-Architected Tool runs reviews against them.

### 39. What is the difference between ECS and EKS?

| Feature | ECS | EKS |
|---------|-----|-----|
| Orchestrator | AWS-native | Managed Kubernetes control plane |
| Learning curve | Lower | Higher |
| Portability | AWS-specific | Standard Kubernetes APIs and tooling |
| Control plane cost | None | Hourly fee per cluster |

Both can run on EC2 or Fargate.

### 40. What is AWS Fargate?

Fargate is serverless compute for containers on ECS and EKS. You specify CPU and memory per task or pod, and AWS runs it without you managing instances. You pay for the requested vCPU and memory while running. You give up host-level access and some tuning options (for example, no custom kernel settings or privileged containers).

### 41. What is the difference between Secrets Manager and SSM Parameter Store?

- **Secrets Manager**: built for secrets. Native rotation (for example RDS credentials), cross-Region replication, per-secret charge.
- **Parameter Store**: configuration and secrets (SecureString), hierarchical names, standard parameters are free, no built-in rotation.

Both encrypt with KMS and are controlled by IAM. For secrets handling in general (never in code, images or logs, rotation, scanning), see [Security question 40](../security/README.md#40-how-should-secrets-and-keys-be-managed).

### 42. What is KMS?

KMS (Key Management Service) creates and controls cryptographic keys, with keys protected in FIPS-validated HSMs.

- **Key types**: AWS owned, AWS managed (`aws/s3`), and customer managed keys (full policy control, rotation, auditing).
- **Envelope encryption**: KMS encrypts a data key, and the data key encrypts the data. Direct KMS `Encrypt` is limited to 4 KB.
- Key policies and grants control use. All use is logged in CloudTrail.

### 43. What is AWS Organizations and what are SCPs?

Organizations manages multiple accounts with consolidated billing, organizational units (OUs) and policies. **Service control policies (SCPs)** set the maximum permissions for accounts or OUs. They do not grant permissions, and they do not apply to the management account. A multi-account strategy (separate accounts for prod, dev, security, logging) limits blast radius. AWS Control Tower automates a baseline setup.

### 44. What is the difference between CloudTrail, Config and CloudWatch?

- **CloudTrail**: who called which API, when, from where (audit log of management and optional data events).
- **Config**: what the resource configuration is and how it changed over time, with rules to check compliance.
- **CloudWatch**: operational metrics, logs and alarms.

### 45. What are the disaster recovery strategies in AWS?

Ordered from lowest cost and slowest recovery to highest cost and fastest recovery:

1. **Backup and restore**: backups copied to another Region. Recovery takes hours.
2. **Pilot light**: data replicated, core infrastructure defined but minimal or stopped. Scale up on failover.
3. **Warm standby**: a scaled-down full environment running. Scale up on failover.
4. **Multi-site active-active**: full capacity in multiple Regions. Near-zero RTO and RPO.

Define **RTO** (acceptable downtime) and **RPO** (acceptable data loss) first.

### 46. How does S3 replication work?

Cross-Region Replication (CRR) and Same-Region Replication (SRR) copy new objects asynchronously to a destination bucket. Requirements: versioning on both buckets and an IAM role for S3. Existing objects need S3 Batch Replication. Use S3 Replication Time Control when you need a 15-minute SLA.

### 47. What is AWS Step Functions?

Step Functions orchestrates workflows as state machines defined in Amazon States Language. It provides retries, catch blocks, parallel and Map states, waits and human-approval patterns, and integrates directly with over 200 AWS services. **Standard** workflows run up to one year and are exactly-once. **Express** workflows are for high-volume, short (up to 5 minutes), at-least-once execution.

### 48. What are the best practices for AWS security?

General cloud principles (least privilege, no wildcard permissions, MFA, encryption, segmentation, audit logging, infrastructure-as-code checks) are in [Security question 42](../security/README.md#42-how-do-you-secure-cloud-environments). The AWS-specific tools are:

- Roles and temporary credentials (IAM roles, IAM Identity Center) instead of long-lived access keys. Do not use the root user for daily work.
- IAM Access Analyzer to find unused or external access.
- KMS for encryption at rest, and TLS in transit (question 42).
- Private subnets, tight security groups and VPC endpoints.
- CloudTrail in all Regions, Config, GuardDuty and Security Hub.
- WAF and Shield for internet-facing applications.
- Multiple accounts with SCPs (question 43).
- Systems Manager or immutable AMIs for patching.

### 49. How do you optimize AWS costs?

- Right-size resources using Compute Optimizer and CloudWatch metrics.
- Use Savings Plans or Reserved Instances for steady usage, and Spot for fault-tolerant work.
- Scale with Auto Scaling, and stop non-production resources off-hours.
- Use S3 lifecycle rules and Intelligent-Tiering. Delete unattached EBS volumes, old snapshots and idle load balancers.
- Reduce data transfer: VPC endpoints, CloudFront, keep traffic in one AZ or Region where possible.
- Use cost allocation tags, Cost Explorer, Budgets and Cost Anomaly Detection.

### 50. What is the difference between Site-to-Site VPN and Direct Connect?

| Feature | Site-to-Site VPN | Direct Connect |
|---------|------------------|----------------|
| Path | Encrypted IPsec over the internet | Dedicated private fiber connection |
| Setup time | Minutes | Weeks |
| Performance | Variable. Up to about 1.25 Gbps per tunnel | Consistent. 1, 10 or 100 Gbps dedicated |
| Encryption | Built in | Not by default. Add MACsec or VPN over Direct Connect |

A common pattern is Direct Connect as primary with VPN as backup. Client VPN is separate and provides remote-user access.

### 51. What is AWS Transit Gateway?

Transit Gateway is a regional router that connects many VPCs, VPNs and Direct Connect gateways through one hub. It replaces a mesh of VPC peering connections (which are non-transitive) and supports multiple route tables for segmentation. You pay per attachment and per GB processed.

### 52. What is Amazon Aurora?

Aurora is a MySQL- and PostgreSQL-compatible relational database with a distributed storage layer.

- Storage is shared by the cluster, replicated 6 ways across 3 AZs, and grows automatically up to 128 TiB.
- Up to 15 Aurora Replicas with low replica lag. Failover typically to a replica.
- **Aurora Serverless v2** scales capacity in fine increments.
- **Global Database** replicates across Regions with typically sub-second lag.

### 53. What is AWS Glue?

Glue is a serverless data integration service. It provides the **Data Catalog** (metadata used by Athena, EMR and Redshift Spectrum), **crawlers** for schema discovery, and Spark-based ETL jobs.

### 54. What is the shared responsibility model?

- **AWS: security of the cloud**: facilities, hardware, network, hypervisor, and managed service infrastructure.
- **Customer: security in the cloud**: data, IAM, network configuration, encryption choices, guest OS patching on EC2 and application security.

For managed services (RDS, Lambda), AWS takes over more layers (OS and database patching), but you still own data, access and configuration.

### 55. How would you design a highly available web application on AWS?

- Route 53 and CloudFront in front, with WAF.
- ALB across at least two AZs, targets in an Auto Scaling group (or ECS/EKS/Fargate service) in private subnets.
- Stateless application tier. Keep sessions in ElastiCache or DynamoDB, and files in S3.
- Database: RDS or Aurora Multi-AZ with read replicas, or DynamoDB.
- Decouple slow work with SQS or SNS/EventBridge.
- NAT Gateway per AZ, health checks, CloudWatch alarms, infrastructure defined as code.
- For Region-level resilience, add a second Region (see disaster recovery strategies).
