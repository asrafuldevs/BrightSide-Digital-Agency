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

export default contactsTableQuery;
