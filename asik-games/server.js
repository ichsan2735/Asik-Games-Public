import express from 'express';
import next from 'next';
import setupSwagger from './src/swagger.js';

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
    const server = express();

    // Setup Swagger
    setupSwagger(server);

    server.all('*', (req, res) => {
        return handle(req, res);
    });

    server.listen(3000, (err) => {
        if (err) throw err;
        console.log('> Ready on http://localhost:3000');
        console.log('> API documentation available at http://localhost:3000/api-docs');
    });
});