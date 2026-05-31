import pool from '../config/database.js';

class Tenant {
  static async findAll() {
    const [rows] = await pool.execute(
      `SELECT t.*, u.username as user_name, u.email as contact_email, p.title as property_title 
       FROM tenants t 
       JOIN users u ON t.user_id = u.id 
       LEFT JOIN properties p ON t.property_id = p.id`
    );
    return rows;
  }

  static async onboard(data) {
    const { user_id, property_id, lease_start, lease_end, monthly_rent, status = 'Active' } = data;
    const [result] = await pool.execute(
      `INSERT INTO tenants (user_id, property_id, lease_start, lease_end, monthly_rent, status) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, property_id, lease_start, lease_end, monthly_rent, status]
    );
    
    if (property_id) {
      await pool.execute('UPDATE properties SET status = "Occupied" WHERE id = ?', [property_id]);
    }
    
    return result.insertId;
  }

  static validate(data) {
    const errors = [];
    if (!data.user_id) errors.push('User ID is required');
    if (data.monthly_rent < 0) errors.push('Monthly rent cannot be negative');
    return { isValid: errors.length === 0, errors };
  }
}

export default Tenant;
