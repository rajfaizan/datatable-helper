# Node Starter

A modern Node.js application starter template with a clean architecture and essential configurations.

## 🚀 Quick Start

### Installation

Install all dependencies:

```bash
npm i
```

### Environment Setup

1. Copy the environment example file:
```bash
cp .env.example .env
```

## 📁 Project Structure

```
├── app.js                 # Main application file
├── nodemon.json          # Nodemon configuration
├── .env                  # Environment variables (create from .env.example)
├── .gitignore           # Git ignore file
├── src/
│   ├── config/          # Configuration files
│   ├── controllers/      # Route controllers
│   ├── dtos/            # Data Transfer Objects
│   ├── helpers/          # Helper functions
│   ├── middleware/       # Custom middleware
│   ├── resources/        # Resource files
│   ├── seeders/          # Database seeders
│   └── services/         # Business logic services
├── routes/               # Route definitions
├── utils/                # Utility functions
└── public/               # Static assets
```

## 🛠️ Available Scripts

```bash
# Start development server
npm run dev

# Start production server
npm start

# Run tests
npm test

```

## 🔧 Configuration

The application uses several configuration files in the `src/config/` directory:

- `dbConfig.js` - Database configuration
- `jwtStrategy.js` - JWT authentication strategy
- `sessionConfig.js` - Session configuration
- `swagger.js` - API documentation setup

## 📚 Dependencies

This project includes:

- **Express.js** - Web framework
- **Database drivers** - For your chosen database
- **JWT** - Authentication
- **Validation** - Request validation with Joi
- **Swagger** - API documentation
- **Development tools** - Nodemon, testing frameworks

## 🚀 Getting Started

1. Clone the repository
2. Run `npm i` to install dependencies
3. Copy `.env.example` to `.env` and configure
4. Start the development server with `npm run dev`
