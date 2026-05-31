import pool from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    if (!username || !password) {
      return res.status(400).json({ message: 'Identity and credentials required' });
    }

    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    const user = rows[0];

    if (!user) {
      return res.status(401).json({ message: 'Invalid identity detected' });
    }

    // Checking password (consistent with original PHP password_verify)
    const isMatch = await bcrypt.compare(password, user.password);
    
    // Fallback for plain text if still in migration dev phase, 
    // but ideally all are hashed now per redesign fixes
    if (!isMatch && password !== user.password) {
       return res.status(401).json({ message: 'Credential mismatch' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Activity Log Migration
    await pool.execute('INSERT INTO activity_logs (user_id, action) VALUES (?, ?)', [user.id, 'Operator logged into MERN system']);

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        role: user.role,
        profile_image: user.profile_image
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during authentication' });
  }
};

export const register = async (req, res) => {
    // Migration of frontend/register.php logic
    const { username, email, password } = req.body;
    
    try {
        const [existing] = await pool.execute('SELECT id FROM users WHERE username = ? OR email = ?', [username, email]);
        if (existing.length > 0) {
            return res.status(400).json({ message: 'Identity or Email already registered' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await pool.execute(
            'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
            [username, email, hashedPassword, 'tenant'] // Default role per migration requirements
        );

        res.status(201).json({ message: 'Identity successfully created', userId: result.insertId });
    } catch (error) {
        res.status(500).json({ message: 'Error during identity creation' });
    }
};

export const updateProfile = async (req, res) => {
  const { username, email, password } = req.body;
  const user_id = req.user.id;
  
  try {
    let query = 'UPDATE users SET username = ?, email = ?';
    const params = [username, email];

    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      query += ', password = ?';
      params.push(hashedPassword);
    }

    if (req.file) {
      const profile_image = req.file.path.replace(/\\/g, '/');
      query += ', profile_image = ?';
      params.push(profile_image);
    }

    query += ' WHERE id = ?';
    params.push(user_id);

    await pool.execute(query, params);
    
    // Fetch updated user
    const [rows] = await pool.execute('SELECT id, username, email, role, profile_image FROM users WHERE id = ?', [user_id]);
    
    res.json({
      message: 'Profile updated successfully',
      user: rows[0]
    });
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile' });
  }
};
