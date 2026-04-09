# Serverless E-Commerce Website 🛒

A fully serverless backend for an e-commerce platform built on AWS.

## Architecture
API Gateway → Lambda → DynamoDB

## AWS Services Used
- AWS Lambda — business logic
- Amazon API Gateway — REST endpoints
- Amazon DynamoDB — product data storage

## How It Works
1. Client sends HTTP request to API Gateway
2. API Gateway triggers Lambda function
3. Lambda reads/writes product data in DynamoDB
4. Response returned to client

## Setup
1. Clone this repo
2. Deploy Lambda functions via AWS Console
3. Create DynamoDB table named products
4. Configure API Gateway routes

## Author
Yogeshwari S — [LinkedIn](https://www.linkedin.com/in/yogeshwari-s-400a7a298)
