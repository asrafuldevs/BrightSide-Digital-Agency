import db from '../config/database.js';
import createAdmin from './seeders/admin.seeder.js';
import contactsTableQuery from './tabels/contacts.table.js';
import usersTableQuery from './tabels/users.table.js';

const createTable = async (tabelName, query) => {
    try {
        await db.query(query);
        console.log(`Table ${tabelName} created successfully`);
    } catch (error) {
        console.error(`Error creating table ${tabelName}:`, error);
    }
};

const createAllTables = async () => {
    try {
        await createTable('users', usersTableQuery);
        await createTable('contacts', contactsTableQuery);

        // Create Initial Admin
        await createAdmin();

        console.log('All tables created successfully');
    } catch (error) {
        console.error('Error creating tables:', error);
        throw error;
    }
};

export default createAllTables;
