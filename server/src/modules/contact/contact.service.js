import db from '../../config/database.js';
import ApiError from '../../utils/ApiError.js';

// Create Contact Message
export const createContactMessage = async (messageData) => {
    const { name, email, phone, message } = messageData;

    const [result] = await db.execute(
        `INSERT INTO contacts (
            name,
            email,
            phone,
            message
        ) VALUES (?, ?, ?, ?)`,
        [name, email, phone || null, message]
    );

    return {
        id: result.insertId,
        name,
        email,
        phone,
        message,
        status: 'NEW',
    };
};

// Get All Contact Messages with Filters
export const getAllContactMessages = async (query) => {
    const { status, search, page = 1, limit = 10 } = query;

    const conditions = [];
    const values = [];

    // Filter by Status
    if (status) {
        conditions.push('status = ?');
        values.push(status);
    }

    // Search by Name, Email, Phone or Message
    if (search) {
        conditions.push(`(
            name LIKE ?
            OR email LIKE ?
            OR phone LIKE ?
            OR message LIKE ?
        )`);

        const searchValue = `%${search}%`;

        values.push(searchValue, searchValue, searchValue, searchValue);
    }

    const whereClause = conditions.length
        ? `WHERE ${conditions.join(' AND ')}`
        : '';

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 10));

    const offset = (currentPage - 1) * pageLimit;

    // Get Total Messages
    const [countResult] = await db.execute(
        `SELECT COUNT(*) AS total
            FROM contacts
            ${whereClause}`,
        values
    );

    const total = countResult[0].total;

    // Get Messages
    const [messages] = await db.execute(
        `SELECT *
            FROM contacts
            ${whereClause}
            ORDER BY created_at DESC
            LIMIT ? OFFSET ?`,
        [...values, pageLimit, offset]
    );

    return {
        messages,
        pagination: {
            total,
            page: currentPage,
            limit: pageLimit,
            totalPages: Math.ceil(total / pageLimit),
        },
    };
};

// Get Single Contact Message
export const getContactMessageById = async (id) => {
    const [messages] = await db.execute(`SELECT * FROM contacts WHERE id = ?`, [
        id,
    ]);

    if (!messages.length) {
        throw new ApiError(404, 'Contact message not found');
    }

    return messages[0];
};

// Update Contact Message Status
export const updateContactMessage = async (id, status) => {
    const [result] = await db.execute(
        `UPDATE contacts
            SET status = ?
            WHERE id = ?`,
        [status, id]
    );

    if (result.affectedRows === 0) {
        throw new ApiError(404, 'Contact message not found');
    }

    return getContactMessageById(id);
};

// Delete Contact Message
export const deleteContactMessage = async (id) => {
    const [result] = await db.execute(`DELETE FROM contacts WHERE id = ?`, [
        id,
    ]);

    if (result.affectedRows === 0) {
        throw new ApiError(404, 'Contact message not found');
    }

    return null;
};
