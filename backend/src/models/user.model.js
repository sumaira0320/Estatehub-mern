import pool from '../config/database.js';

class User {
  static async findByUsername(username) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
    return rows[0];
  }

  static async findById(id) {
    const [rows] = await pool.execute('SELECT id, username, email, role, profile_image FROM users WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(data) {
    const { username, email, password, role = 'user' } = data;
    const [result] = await pool.execute(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, password, role]
    );
    return result.insertId;
  }

  static async updateProfile(id, data) {
    const { username, profile_image } = data;
    await pool.execute(
      'UPDATE users SET username = ?, profile_image = ? WHERE id = ?',
      [username, profile_image, id]
    );
  }

  static validate(data) {
    const errors = [];
    if (!data.username || data.username.length < 3) errors.push('Username must be at least 3 characters');
    if (!data.email || !data.email.includes('@')) errors.push('Valid email is required');
    if (data.password && data.password.length < 6) errors.push('Password must be at least 6 characters');
    return { isValid: errors.length === 0, errors };
  }
}

export default User;
