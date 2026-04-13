# Gender API
A simple Node.js/Express API that integrates with the Genderize API to predict gender based on a given name, process the response, and return a structured result.

## Features

- Integrates with the Genderize API
- Validates query parameters
- Processes and transforms API response
- Computes confidence level
- Handles errors and edge cases properly
- Returns standardized JSON responses
- CORS enabled for cross-origin access

## Endpoint
GET /api/classify?name={name}

### Example Request
/api/classify?name=osborn

## ✅ Success Response (200 OK)

```json
{
  "status": "success",
  "data": {
     "name": "osborn",
      "gender": "male",
      "probability": 0.99,
      "sample_size": 862,
      "is_confident": true,
      "processed_at": "2026-04-13T22:53:19.085Z"
  }
}
```

## ❌ Error Responses

### 400 Bad Request
```json
{
  "status": "error",
  "message": "Name query parameter is required"
}
```

### 422 Unprocessable Entity
```json
{
  "status": "error",
  "message": "Name must be a string containing only letters"
}
```

### No Prediction Available
```json
{
  "status": "error",
  "message": "No prediction available for the provided name"
}
```

### 500 / 502 Server Errors
```json
{
  "status": "error",
  "message": "Internal server error"
}
```

## Processing Logic

- `sample_size` is derived from `count`
- `is_confident` is `true` only if:
  - probability ≥ 0.7
  - sample_size ≥ 100
- `processed_at` is dynamically generated using UTC ISO 8601 format

## Installation & Setup

1. **Clone the repository**
```bash
git clone https://github.com/osborn94/gender_api.git
cd gender_api
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the server**
```bash
node server.js
```

4. **Test locally**
http://localhost:3000/api/classify?name=osborn

## Deployment
This project is deployed using **Railway**.

## Testing
Use:
- Browser
- Postman/Thunder Client

## Tech Stack

- Node.js
- Express.js
- Axios
- CORS
