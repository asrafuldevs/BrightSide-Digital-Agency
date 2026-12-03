import db from '../../config/database.js';
import ApiError from '../../utils/ApiError.js';

// Get All Users
export const getAllUsers = async (query) => {
    const { search, role, page = 1, limit = 10 } = query;

    const conditions = ['is_deleted = FALSE'];
    const values = [];

    // Search by Name, Email or Phone
    if (search) {
        conditions.push(`(
            name LIKE ?
            OR email LIKE ?
            OR phone_number LIKE ?
        )`);

        const searchValue = `%${search}%`;

        values.push(searchValue, searchValue, searchValue);
    }

    // Filter by Role
    if (role) {
        conditions.push('role = ?');
        values.push(role);
    }

    const whereClause = `WHERE ${conditions.join(' AND ')}`;

    const currentPage = Math.max(1, Number(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, Number(limit) || 10));

    const offset = (currentPage - 1) * pageLimit;

    // Total Users
    const [countResult] = await db.execute(
        `SELECT COUNT(*) AS total
        FROM users
        ${whereClause}`,
        values
    );

    const total = countResult[0].total;

    // User List
    const [users] = await db.execute(
        `SELECT
            id,
            name,
            email,
            phone_number AS phoneNumber,
            role,
            avatar_url AS avatarUrl,
            created_at,
            updated_at
        FROM users
        ${whereClause}
        ORDER BY created_at DESC
        LIMIT ? OFFSET ?`,
        [...values, pageLimit, offset]
    );

    return {
        users,
        pagination: {
            total,
            page: currentPage,
            limit: pageLimit,
            totalPages: Math.ceil(total / pageLimit),
        },
    };
};

// Get Single User
export const getUserById = async (id) => {
    const [users] = await db.execute(
        `SELECT
            id,
            name,
            email,
            phone_number AS phoneNumber,
            role,
            avatar_url AS avatarUrl,
            created_at,
            updated_at
        FROM users
        WHERE id = ? AND is_deleted = FALSE
        LIMIT 1`,
        [id]
    );

    if (!users.length) {
        throw new ApiError(404, 'User not found');
    }

    return users[0];
};

const updateFields = {
    name: 'name',
    email: 'email',
    phoneNumber: 'phone_number',
    avatarUrl: 'avatar_url',
};

// Update User
export const updateUser = async (id, userData) => {
    await getUserById(id);

    const updates = [];
    const values = [];

    for (const [key, column] of Object.entries(updateFields)) {
        if (userData[key] !== undefined) {
            updates.push(`${column} = ?`);
            values.push(userData[key]);
        }
    }

    if (!updates.length) {
        throw new ApiError(400, 'No fields provided for update');
    }

    values.push(id);

    await db.execute(
        `UPDATE users
            SET ${updates.join(', ')}
            WHERE id = ? AND is_deleted = FALSE`,
        values
    );

    return getUserById(id);
};

export const updateUserRole = async (id, role) => {
    await getUserById(id);

    await db.execute(
        `UPDATE users
            SET role = ?
            WHERE id = ? AND is_deleted = FALSE`,
        [role, id]
    );

    return getUserById(id);
};




export const deleteUser = async (id) => {
    await getUserById(id);

    await db.execute(
        `UPDATE users
            SET is_deleted = TRUE
            WHERE id = ?`,
        [id]
    );

    return null;
};
