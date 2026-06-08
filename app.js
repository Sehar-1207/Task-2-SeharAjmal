const express = require('express');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const carRoutes = require('./routes/carRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
const swaggerDocument = YAML.load(path.join(__dirname, './swagger.yaml'));
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.get('/', (req, res) => {
    res.status(200).json({ 
        message: "Car Rental System Backend API Engine is operational. View docs at /api-docs" 
    });
});

app.use('/api/cars', carRoutes);        
app.use('/api/bookings', bookingRoutes);  

app.use((req, res) => {
    res.status(404).json({ 
        message: `Fail: Process path '${req.originalUrl}' does not exist on this server.` 
    });
});

module.exports = app;