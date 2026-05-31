import pool from '../config/database.js';

class Agent {
  static async findAll() {
    const [rows] = await pool.execute('SELECT * FROM agents ORDER BY rating DESC');
    return rows;
  }

  static async create(data) {
    const fields = ['full_name', 'email', 'cell_no', 'cnic', 'operational_area', 'office_address', 'experience', 'rating', 'specialization', 'commission', 'status', 'bio'];
    const placeholders = fields.map(() => '?').join(', ');
    const values = fields.map(f => data[f]);
    
    const [result] = await pool.execute(
      `INSERT INTO agents (${fields.join(', ')}) VALUES (${placeholders})`,
      values
    );
    return result.insertId;
  }

  static validate(data) {
    const errors = [];
    if (!data.full_name) errors.push('Full name is required');
    if (!data.cell_no) errors.push('Cell number is required');
    if (data.email && !data.email.includes('@')) errors.push('Invalid email format');
    return { isValid: errors.length === 0, errors };
  }
}

export default Agent;
