# AWS E-Commerce Cart Simulator

**Author:** Christian Peleck

## Overview

A clean, responsive web application that demonstrates interaction with an AWS REST API. This simulator provides a user-friendly interface to test and interact with an e-commerce shopping cart API hosted on AWS API Gateway.

## Features

- **Clean, Professional Design** - Built with Tailwind CSS for a modern, mobile-friendly interface
- **API Testing Interface** - Easy-to-use controls for testing GET, POST, and DELETE operations
- **Real-time Response Display** - All API responses are formatted and displayed in a monospace text area
- **Error Handling** - Comprehensive error handling with detailed error messages
- **Pre-configured API** - Ready to use with AWS API Gateway endpoint

## How to Use

### 1. Access the Application
Open the application in your web browser. The page will display the AWS E-Commerce Cart Simulator interface.

### 2. API Endpoint
The API endpoint URL is pre-configured:
```
https://jeafq7rred.execute-api.us-east-2.amazonaws.com/prod
```

You can change this URL if needed to test different endpoints.

### 3. Available Operations

#### Add Item (POST)
- Enter an Item ID in the input field (e.g., "A101", "B202", "C303")
- Click the "Add Item (POST)" button
- The item will be added to the cart with a default quantity of 1
- The API response will show the result

#### View Cart (GET)
- Click the "View Cart (GET)" button
- The API will return all items currently in the cart
- The response will display the complete cart contents

#### Clear Cart (DELETE)
- Click the "Clear Cart (DELETE)" button
- The API will remove all items from the cart
- The response will confirm the cart has been cleared

### 4. API Response
All API responses appear in the "API Response" text area at the bottom of the page, including:
- Timestamps for each request
- HTTP status codes
- Formatted JSON responses
- Detailed error messages if something goes wrong

## Technical Details

### Technologies Used
- **HTML5** - Semantic markup structure
- **Tailwind CSS** - Utility-first CSS framework for styling
- **JavaScript (ES6+)** - Fetch API for HTTP requests
- **Python HTTP Server** - Simple server for local development

### API Request Format

**POST Request (Add Item):**
```json
{
  "item_id": "A101",
  "quantity": 1
}
```

**GET Request (View Cart):**
- No request body required

**DELETE Request (Clear Cart):**
- No request body required

### Error Handling
The application includes comprehensive error handling for:
- Missing API endpoint URL
- Missing Item ID for POST requests
- Network errors and timeouts
- HTTP error responses (4xx, 5xx)
- Invalid JSON responses

## Project Structure

```
.
├── index.html          # Main HTML file with UI structure
├── script.js           # JavaScript for API interactions
├── style.css           # Additional CSS (minimal, mostly using Tailwind)
└── README.md           # This file
```

## Running the Application

The application is served using Python's built-in HTTP server:

```bash
python3 -m http.server 5000
```

Access the application at: `http://localhost:5000`

## Browser Compatibility

This application works on all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

**Requirements:** JavaScript must be enabled in your browser.

## Security & Best Practices

- All API requests use proper `Content-Type: application/json` headers
- Try-catch blocks handle all network errors gracefully
- No sensitive data is stored or logged
- CORS must be enabled on the API Gateway for cross-origin requests

## Notes

- The Tailwind CSS CDN is used for development convenience
- For production deployment, consider installing Tailwind CSS locally
- The API endpoint can be modified in the input field at the top of the page

## License

This is a demonstration project for educational purposes.

---

**Created by Christian Peleck**
