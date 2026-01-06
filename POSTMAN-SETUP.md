# Postman Collection Setup Guide

This guide will help you import and use the Postman collection for testing the microservices with Kafka communication.

## Files Included

1. **Microservices-API.postman_collection.json** - Complete API collection
2. **Postman-Environment.postman_environment.json** - Environment variables

## Setup Instructions

### 1. Import Collection

1. Open Postman
2. Click **Import** button (top left)
3. Select **File** tab
4. Choose `Microservices-API.postman_collection.json`
5. Click **Import**

### 2. Import Environment

1. Click **Environments** in the left sidebar (or use the gear icon)
2. Click **Import**
3. Choose `Postman-Environment.postman_environment.json`
4. Click **Import**
5. Select the imported environment from the environment dropdown (top right)

### 3. Verify Services Are Running

Before testing, ensure all services are running:

- **Service-A (Order Service)**: `http://localhost:4500`
- **Service-B (User Service)**: `http://localhost:4501`
- **Service-C (Product Service)**: `http://localhost:4502`
- **Kafka**: Running via Docker (`docker ps` should show kafka, zookeeper, kafka-ui)

### 4. Test Flow

#### Step 1: Health Checks
Start by checking all services are healthy:
- `Health Checks > Order Service Health`
- `Health Checks > User Service Health`
- `Health Checks > Product Service Health`

#### Step 2: Create Test Data
1. **Create User**:
   - Run `User Service > Create User`
   - The `userId` will be automatically saved to environment variable

2. **Create Product**:
   - Run `Product Service > Create Product`
   - The `productId` will be automatically saved to environment variable

#### Step 3: Test Kafka Communication
1. **Create Order (Kafka)**:
   - This will use Kafka to validate user and product exist
   - Check console logs in Service-A, Service-B, and Service-C to see Kafka messages
   - The `orderId` will be automatically saved

2. **Get Order With User (Kafka)**:
   - Fetches order with user details via Kafka from Service-B

3. **Get Order With Products (Kafka)**:
   - Fetches order with product details via Kafka from Service-C

4. **Get Order With User and Products (Kafka)**:
   - Fetches complete order with both user and product details via Kafka

## Collection Structure

### User Service (Service-B)
- Create User
- Get All Users
- Get User By ID
- Get Users By IDs (Batch)

### Product Service (Service-C)
- Create Product
- Get All Products
- Get Product By ID
- Get Products By IDs (Batch)

### Order Service (Service-A) - Kafka Communication
- **Create Order (Kafka)** - Uses Kafka to validate user/product
- **Create Order (Manual IDs)** - For testing with specific IDs
- Get All Orders
- Get Order By ID
- **Get Order With User (Kafka)** - Fetches user via Kafka
- **Get Order With Products (Kafka)** - Fetches products via Kafka
- **Get Order With User and Products (Kafka)** - Complete order via Kafka
- Get Orders By User ID
- Update Order Status
- Delete Order

### Health Checks
- Order Service Health
- User Service Health
- Product Service Health

## Environment Variables

The collection uses these environment variables (automatically set by tests):

- `userId` - Set after creating a user
- `productId` - Set after creating a product
- `orderId` - Set after creating an order

You can also manually set these in the environment:
- `baseUrl` - Base URL (default: http://localhost)
- `orderServiceUrl` - Order service URL
- `userServiceUrl` - User service URL
- `productServiceUrl` - Product service URL

## Testing Kafka Communication

To verify Kafka is working:

1. **Check Service Logs**:
   - Service-A should show: `[UsersClientService] Sending Kafka request for user ID: ...`
   - Service-B should show: `[UsersKafkaController] Looking up user: ...`
   - Service-B should show: `[UsersKafkaController] Found user: ...`

2. **Check Kafka UI**:
   - Open `http://localhost:8080`
   - Navigate to **Topics** to see message flow
   - Check **Consumer Groups** to see active consumers

3. **Test Error Scenarios**:
   - Try creating an order with non-existent user ID
   - Try creating an order with non-existent product ID
   - These should return appropriate error messages

## Troubleshooting

### Connection Refused Errors
- Ensure all services are running
- Check ports 4500, 4501, 4502 are not in use
- Verify services started successfully

### Kafka Connection Errors
- Ensure Kafka is running: `docker ps`
- Check Kafka health: `docker logs kafka`
- Restart services after starting Kafka
- Verify Kafka broker: `localhost:9092`

### User/Product Not Found
- Create user and product first
- Use the IDs from created resources
- Check database if IDs exist

## Quick Test Sequence

1. Health Checks (all 3 services)
2. Create User → saves `userId`
3. Create Product → saves `productId`
4. Create Order (Kafka) → uses saved IDs, saves `orderId`
5. Get Order With User and Products (Kafka) → verifies Kafka communication

## Notes

- All requests that use Kafka are marked with "(Kafka)" in the name
- The collection includes automatic tests that verify responses
- Environment variables are automatically set when creating resources
- Use "Create Order (Manual IDs)" if you want to test with specific IDs

