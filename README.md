# Abdul's Weather API

A simple Node.js weather API service.

### Pre-reqs

- Docker & Docker Compose
- Node.js 22

### Run the app

```bash
# Clone the repo
git clone <your-repo>
cd weather-api

# Start services
docker-compose up -d

# Check logs
docker-compose logs -f

# or both
docker-compose up

# Stop services
docker-compose down
```

The API will be available at `http://localhost:3001`

## API Endpoints

### Get Weather forcast

```bash
curl -H "Authorization: Basic dXNlcg==" "http://localhost:3001/api/weather?lat=37.7749&long=-122.4194" | jq
```

## Testing

```bash
# Run integration tests (server must be running)
docker-compose up -d
npm test

# Stop services
docker-compose down
```

## Example Response

```json
{
  "success": true,
  "data": {
    "forcast": "Sunny",
    "temperatureRating": "moderate"
  }
}
```
