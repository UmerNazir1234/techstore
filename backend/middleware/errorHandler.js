// Error handling middleware
export const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;

  console.error('Error Details:', {
    name: err.name,
    message: err.message,
    statusCode: err.statusCode,
  });

  // Wrong MongoDB ID error
  if (err.name === 'CastError') {
    const message = `Resource not found. Invalid: ${err.path}`;
    err.statusCode = 400;
    return res.status(err.statusCode).json({
      success: false,
      message,
    });
  }

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors)
      .map((e) => e.message)
      .join(', ');
    const message = `Validation Error: ${errors}`;
    err.statusCode = 400;
    console.error('Validation Error:', errors);
    return res.status(err.statusCode).json({
      success: false,
      message,
      errors: Object.keys(err.errors),
    });
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    const message = `${field} already exists. Please use a different value.`;
    err.statusCode = 400;
    return res.status(err.statusCode).json({
      success: false,
      message,
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    const message = 'JSON Web Token is invalid. Try Again!';
    err.statusCode = 400;
    return res.status(err.statusCode).json({
      success: false,
      message,
    });
  }

  if (err.name === 'TokenExpiredError') {
    const message = 'JSON Web Token is expired. Try Again!';
    err.statusCode = 400;
    return res.status(err.statusCode).json({
      success: false,
      message,
    });
  }

  console.error('Unhandled Error:', err);
  res.status(err.statusCode).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
};

export default errorHandler;
