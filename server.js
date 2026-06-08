const app = require('./app');

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log(`========================================================`);
    console.log(` API endpoint: http://localhost:${PORT}`);
    console.log(`========================================================`);
});

process.on('unhandledRejection', (err) => {
    console.error(`Fatal Runtime Unhandled Exception: ${err.message}`);
    server.close(() => process.exit(1));
});