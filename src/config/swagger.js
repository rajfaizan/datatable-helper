import express from "express";
import { serve, setup } from "swagger-ui-express";
import { baseUrl } from "./constant.js";
import swaggerJsdoc from "swagger-jsdoc";

const router = express.Router();

// Swagger JSDoc configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: process.env.APP_NAME || 'API Documentation',
      version: '1.0.0',
      description: 'API Documentation for your application',
    },
    servers: [
      {
        url: baseUrl() + "/api/v1",
        description: "API base URL",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
    },
  },
  apis: [
    './routes/**/*.js',
    './controllers/**/*.js',
    './models/**/*.js'
  ], // Path to the API files with annotations
};

const swaggerDocument = swaggerJsdoc(swaggerOptions);

if (process.env.ENV !== "production") {
  router.use(
    "/",
    serve,
    setup(swaggerDocument, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    })
  );
  
  // Expose the swagger JSON
  router.get('/json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerDocument);
  });
}

export default router;