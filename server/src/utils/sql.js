import db from '../config/database.js';

const usersTableQuery = `
    CREATE TABLE IF NOT EXISTS users (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL UNIQUE,
        phone_number VARCHAR(20) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        role ENUM('USER', 'ADMIN') NOT NULL DEFAULT 'USER',
        avatar_url VARCHAR(500) NULL DEFAULT NULL,
        is_deleted BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )`;

const contactsTableQuery = `
    CREATE TABLE IF NOT EXISTS contacts (
        id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NULL DEFAULT NULL,
        message TEXT NOT NULL,
        status ENUM('NEW', 'READ', 'ARCHIVED') NOT NULL DEFAULT 'NEW',
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

        INDEX idx_contacts_status (status)
    )`;

// const usersTableQuery = `DROP TABLE IF EXISTS users;`;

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

        console.log('All tables created successfully');
    } catch (error) {
        console.error('Error creating tables:', error);
        throw error;
    }
};

export default createAllTables;
