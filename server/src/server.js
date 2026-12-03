import 'dotenv/config';
import createAllTables from './database/sql.js';
const { default: app } = await import('./app.js');
const { default: db } = await import('./config/database.js');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await db.query('SELECT 1');
        console.log('Database connected successfully');

        await createAllTables();

        app.listen(PORT, () => {
            console.log(`Server running on port http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error('Server startup failed:', error.message);
        process.exit(1);
    }
};

startServer();
