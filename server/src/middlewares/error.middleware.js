const errorHandler = (err, req, res, next) => {
    console.error(err);

    let statusCode = err.statusCode || 500;
    let message = err.message || 'Internal server error';
    let errors = err.errors || null;

    // MySQL duplicate entry error
    if (err.code === 'ER_DUP_ENTRY') {
        statusCode = 409;
        message = 'Email or phone number already exists';
        errors = null;
    }

    // MySQL foreign key error
    if (err.code === 'ER_NO_REFERENCED_ROW_2') {
        statusCode = 400;
        message = 'Referenced record does not exist';
    }

    // MySQL connection error
    if (
        err.code === 'ECONNREFUSED' ||
        err.code === 'PROTOCOL_CONNECTION_LOST'
    ) {
        statusCode = 503;
        message = 'Database service unavailable';
    }

    // Hide unexpected internal errors
    if (statusCode >= 500 && !err.statusCode) {
        message = 'Internal server error';
        errors = null;
    }

    res.status(statusCode).json({
        success: false,
        message,
        ...(errors && { errors }),
    });
};

export default errorHandler;
