# Portfolio Backend

This backend handles contact form submissions for your portfolio. It sends messages to your email and stores them in a local SQLite database.

## Setup

1. Copy `.env.example` to `.env` and fill in your email and SMTP details.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the server:
   ```
   npm start
   ```

## API

POST `/api/contact`
- Body: `{ name, email, message }`
- Sends an email and stores the message in the database.

## Requirements
- Node.js 18+
- SMTP credentials for email delivery
