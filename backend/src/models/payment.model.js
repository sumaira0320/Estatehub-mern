import pool from '../config/database.js';

class Payment {
  static async findAll(filters = {}) {
    const { search, status } = filters;
    let query = `SELECT p.*, u.username as user_name, u.email as contact_email, prop.title as property_title 
                 FROM payments p 
                 JOIN tenants t ON p.tenant_id = t.id 
                 JOIN users u ON t.user_id = u.id 
                 LEFT JOIN properties prop ON t.property_id = prop.id 
                 WHERE 1=1`;
    const params = [];

    if (search) {
      query += " AND (p.invoice_number LIKE ? OR u.username LIKE ? OR prop.title LIKE ?)";
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    if (status) {
      query += " AND p.payment_status = ?";
      params.push(status);
    }

    query += " ORDER BY p.payment_date DESC";
    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async create(data) {
    const { tenant_id, amount_paid, billing_month, payment_method = 'Cash', notes = '', payment_status = 'Pending' } = data;
    const invoice_number = 'INV-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    
    const [result] = await pool.execute(
      `INSERT INTO payments (tenant_id, invoice_number, amount_paid, billing_month, payment_method, notes, payment_status) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [tenant_id, invoice_number, amount_paid, billing_month, payment_method, notes, payment_status]
    );
    return result.insertId;
  }

  static validate(data) {
    const errors = [];
    if (!data.tenant_id) errors.push('Tenant ID is required');
    if (!data.amount_paid || data.amount_paid <= 0) errors.push('Positive amount is required');
    if (!data.billing_month) errors.push('Billing month is required');
    return { isValid: errors.length === 0, errors };
  }
}

export default Payment;
