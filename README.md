# Call Center Management System

An advanced call center management system with Asterisk integration, AI-powered insights, and a modern dashboard.

## Features

- **Agent Management:** Complete agent scheduling, performance tracking, and skills-based routing
- **Real-time Monitoring:** Live call monitoring, recording, and quality assessment
- **Asterisk PBX Integration:** Seamless telephony services and call handling
- **AI & Machine Learning:** Call analysis for sentiment detection and conversation insights
- **Advanced Analytics:** Customizable metrics and reporting dashboards
- **Customer Interaction:** Comprehensive history and CRM integration
- **Supervisor Tools:** Real-time monitoring and intervention capabilities
- **Predictive Analysis:** ML models for call volume prediction and resource optimization

## Technology Stack

- **Frontend:** React with TypeScript, Tailwind CSS
- **Backend:** Node.js with Express
- **Database:** PostgreSQL
- **Real-time Communication:** Socket.IO
- **Telephony:** Asterisk PBX integration
- **AI/ML:** TensorFlow.js for sentiment analysis and predictions

## Getting Started

### Prerequisites

- Node.js (v14+)
- PostgreSQL
- Asterisk PBX (optional for full telephony functionality)

### Installation

1. Clone the repository
2. Install dependencies:
   ```
   npm install
   ```
3. Configure environment variables:
   ```
   cp .env.example .env
   # Edit .env with your configuration details
   ```
4. Initialize the database:
   ```
   psql -U postgres -d callcenter -f db/schema.sql
   ```
5. Start the development server:
   ```
   npm run dev
   ```

## Configuration

### Database Setup

The system uses PostgreSQL. The schema can be found in `db/schema.sql`.

### Asterisk Integration

To integrate with Asterisk PBX:

1. Configure Asterisk with ARI (Asterisk REST Interface) enabled
2. Update the Asterisk connection details in `.env`
3. Make sure the Asterisk server is accessible from the application server

### AI Models

The system uses TensorFlow.js for:
- Sentiment analysis of call transcripts
- Call volume prediction
- Agent performance optimization

## License

[MIT](LICENSE)