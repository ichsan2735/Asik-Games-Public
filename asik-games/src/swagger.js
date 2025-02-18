// src/swagger.js
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Asik Games API',
            version: '1.0.0',
            description: 'API documentation for Asik Games',
        },
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            },
            schemas: {
                Product: {
                    type: 'object',
                    properties: {
                        _id: {
                            type: 'string',
                            description: 'The auto-generated id of the product'
                        },
                        name: {
                            type: 'string',
                            description: 'The name of the product'
                        },
                        description: {
                            type: 'string',
                            description: 'The description of the product'
                        },
                        price: {
                            type: 'number',
                            description: 'The price of the product'
                        },
                        imageUrl: {
                            type: 'string',
                            description: 'The URL of the product image'
                        },
                        category: {
                            type: 'string',
                            description: 'The category of the product'
                        },
                        slug: {
                            type: 'string',
                            description: 'The URL-friendly slug of the product'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'The date the product was created'
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'The date the product was last updated'
                        }
                    }
                },
                Wishlist: {
                    type: 'object',
                    properties: {
                        _id: {
                            type: 'string',
                            description: 'The auto-generated id of the wishlist'
                        },
                        userId: {
                            type: 'string',
                            description: 'The user ID who owns this wishlist'
                        },
                        gameId: {
                            type: 'string',
                            description: 'The game ID in the wishlist'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'The date the wishlist was created'
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'The date the wishlist was last updated'
                        }
                    }
                },
                User: {
                    type: 'object',
                    properties: {
                        _id: {
                            type: 'string',
                            description: 'The auto-generated id of the user'
                        },
                        username: {
                            type: 'string',
                            description: 'The username'
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'The email address'
                        }
                    }
                }
            }
        }
    },
    apis: [
        './src/app/api/**/route.ts',
        './app/api/**/route.ts'
    ]
};

const swaggerSpec = swaggerJSDoc(options);

export default function setupSwagger(app) {
    app.get('/api-docs.json', (req, res) => {
        res.setHeader('Content-Type', 'application/json');
        res.send(swaggerSpec);
    });

    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}