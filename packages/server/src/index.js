import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';

const app = express();
const PORT = 5000;
const JWT_SECRET = 'demo1-secret-key-2024';

// Middleware
app.use(cors());
app.use(express.json());

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;

  // Demo: accept any credentials
  if (!username || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Username and password are required' 
    });
  }

  // Generate mock JWT token
  const token = jwt.sign(
    { username, id: Math.floor(Math.random() * 1000) },
    JWT_SECRET,
    { expiresIn: '1h' }
  );

  res.json({
    success: true,
    message: 'Login successful',
    token,
    user: { username }
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
