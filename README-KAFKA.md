# Kafka Microservices Communication Setup

This project implements Kafka-based communication between three NestJS microservices.

## Architecture

- **Service-A (Order Service)**: Publishes requests to Kafka and consumes responses
- **Service-B (User Service)**: Consumes Kafka messages and responds with user data
- **Service-C (Product Service)**: Consumes Kafka messages and responds with product data
- **Kafka + Zookeeper**: Message broker infrastructure

## Prerequisites

- Docker and Docker Compose
- Node.js 18+ and npm
- PostgreSQL databases for each service

## Setup Instructions

### 1. Start Kafka and Zookeeper

```bash
docker-compose up -d
```

This will start:
- Zookeeper on port `2181`
- Kafka on port `9092`
- Kafka UI on port `8080` (optional, for monitoring)

### 2. Install Dependencies

Install dependencies for all three services:

```bash
# Service-A
cd Service-A
npm install

# Service-B
cd ../Service-B
npm install

# Service-C
cd ../service-c
npm install
```

### 3. Configure Environment Variables

Copy the example environment files and configure them:

```bash
# Service-A
cd Service-A
cp env.example .env

# Service-B
cd ../Service-B
cp env.example .env

# Service-C
cd ../service-c
cp env.example .env
```

Update the `.env` files with your database URLs and Kafka broker address if needed.

### 4. Run Database Migrations

For each service, run Prisma migrations:

```bash
# Service-A
cd Service-A
npm run prisma:migrate
npm run prisma:generate

# Service-B
cd ../Service-B
npm run prisma:migrate
npm run prisma:generate

# Service-C
cd ../service-c
npm run prisma:migrate
npm run prisma:generate
```

### 5. Start the Services

Start all three services in separate terminals:

```bash
# Terminal 1 - Service-A (Order Service)
cd Service-A
npm run start:dev

# Terminal 2 - Service-B (User Service)
cd Service-B
npm run start:dev

# Terminal 3 - Service-C (Product Service)
cd service-c
npm run start:dev
```

## Message Patterns

The services communicate using the following Kafka message patterns:

### User Service (Service-B)
- `user.get.by.id` - Get user by ID
- `user.get.by.ids` - Get multiple users by IDs
- `user.get.all` - Get all users

### Product Service (Service-C)
- `product.get.by.id` - Get product by ID
- `product.get.by.ids` - Get multiple products by IDs
- `product.get.all` - Get all products

## Testing the Setup

### 1. Check Kafka UI

Visit `http://localhost:8080` to see Kafka topics and messages in real-time.

### 2. Test Order Service

The Order Service (Service-A) will automatically use Kafka to communicate with User and Product services when:
- Creating orders (validates user exists)
- Fetching orders with user/product details

Example API call:
```bash
# Create an order (Service-A will use Kafka to validate user and product)
curl -X POST http://localhost:4500/orders \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "user-id",
    "items": [
      {
        "productId": "product-id",
        "productName": "Product Name",
        "quantity": 2,
        "price": 29.99
      }
    ]
  }'
```

## Monitoring

### Kafka UI
Access Kafka UI at `http://localhost:8080` to:
- View topics and partitions
- Monitor message flow
- Inspect consumer groups
- View message payloads

### Service Logs
Each service logs Kafka connection status on startup:
- `📨 Kafka microservice connected to: localhost:9092`

## Troubleshooting

### Kafka Connection Issues

1. **Check if Kafka is running:**
   ```bash
   docker ps
   ```
   You should see `zookeeper` and `kafka` containers running.

2. **Check Kafka logs:**
   ```bash
   docker logs kafka
   ```

3. **Verify Kafka broker address:**
   Ensure `KAFKA_BROKER=localhost:9092` in all service `.env` files.

### Service Communication Issues

1. **Check service logs** for Kafka connection errors
2. **Verify message patterns** match between services
3. **Check Kafka UI** to see if messages are being produced/consumed

### Common Issues

- **Port conflicts**: Ensure ports 4500, 4501, 4502, 9092, 2181, and 8080 are available
- **Kafka not ready**: Wait a few seconds after starting Kafka before starting services
- **Consumer group conflicts**: Each service uses unique consumer group IDs

## Docker Compose Commands

```bash
# Start Kafka and Zookeeper
docker-compose up -d

# Stop Kafka and Zookeeper
docker-compose down

# View logs
docker-compose logs -f kafka
docker-compose logs -f zookeeper

# Restart services
docker-compose restart
```

## Architecture Benefits

1. **Decoupled Communication**: Services communicate asynchronously via Kafka
2. **Scalability**: Multiple instances of services can consume from the same topics
3. **Resilience**: Messages are persisted and can be replayed
4. **Monitoring**: Kafka UI provides visibility into message flow
5. **Flexibility**: Easy to add new services or message patterns

## Next Steps

- Add event-driven patterns (publish/subscribe)
- Implement message serialization/deserialization
- Add retry mechanisms and error handling
- Implement message versioning
- Add distributed tracing for Kafka messages

