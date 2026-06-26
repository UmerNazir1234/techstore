import express from 'express';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Admin login endpoint
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;

    console.log('🔐 Admin login attempt:', username);

    // Get credentials from environment
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;

    // Validate credentials
    if (username !== adminUsername || password !== adminPassword) {
      console.log('❌ Invalid credentials');
      return res.status(401).json({
        success: false,
        message: 'Invalid username or password',
      });
    }

    console.log('✅ Credentials valid, generating token');

    // Generate JWT token
    const token = jwt.sign(
      { username, role: 'admin' },
      process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_in_production',
      { expiresIn: '7d' }
    );

    console.log('✅ Admin login successful');

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        username,
        role: 'admin',
      },
    });
  } catch (error) {
    console.error('❌ Login error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Login failed',
    });
  }
});

// Verify token endpoint
router.post('/verify', (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided',
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'your_jwt_secret_key_here_change_in_production'
    );

    res.status(200).json({
      success: true,
      user: decoded,
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token',
    });
  }
});

export default router;
