# Base64 Encoder/Decoder App

A simple web application that allows users to encode text to Base64 and decode Base64 back to text. The application features a clean and responsive user interface.

## Features

- Encode plain text to Base64
- Decode Base64 to plain text
- Copy results to clipboard
- Responsive design for mobile and desktop

## Technologies Used

- **Backend**: Node.js with Express
- **Frontend**: HTML, CSS, JavaScript
- **Containerization**: Docker

## Running the Application

### Prerequisites

- Node.js and npm (for local development)
- Docker and Docker Compose (for containerized deployment)

### Local Development

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Start the application:
   ```
   npm start
   ```
4. Open your browser and navigate to `http://localhost:3000`

### Using Docker

1. Build and start the container:
   ```
   docker-compose up -d
   ```
2. Open your browser and navigate to `http://localhost:3000`

3. To stop the container:
   ```
   docker-compose down
   ```

## API Endpoints

- **POST /api/encode**: Encodes plain text to Base64
  - Request body: `{ "text": "string to encode" }`
  - Response: `{ "result": "encoded string" }`

- **POST /api/decode**: Decodes Base64 to plain text
  - Request body: `{ "text": "base64 to decode" }`
  - Response: `{ "result": "decoded string" }`

## License

ISC