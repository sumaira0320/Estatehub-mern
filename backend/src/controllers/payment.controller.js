import pool from '../config/database.js';

// Admin: Get financial ledger
export const getPayments = async (req, res) => {
  const { search, status } = req.query;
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

  try {
    const [rows] = await pool.execute(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching financial ledger' });
  }
};

// Admin: Generate invoice
export const addPayment = async (req, res) => {
  const { tenant_id, amount_paid, billing_month, payment_method, notes, payment_status } = req.body;
  const invoice_number = 'INV-' + Math.random().toString(36).substring(2, 8).toUpperCase();
  
  try {
    const [result] = await pool.execute(
      `INSERT INTO payments (tenant_id, invoice_number, amount_paid, billing_month, payment_method, notes, payment_status) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [tenant_id, invoice_number, amount_paid, billing_month, payment_method, notes, payment_status]
    );
    res.status(201).json({ message: 'Invoice generated successfully', paymentId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error generating invoice' });
  }
};

// Admin: Update payment status
export const updatePayment = async (req, res) => {
  const { id } = req.params;
  const { amount_paid, billing_month, payment_method, notes, payment_status } = req.body;
  try {
    await pool.execute(
      `UPDATE payments SET amount_paid=?, billing_month=?, payment_method=?, notes=?, payment_status=? WHERE payment_id=?`,
      [amount_paid, billing_month, payment_method, notes, payment_status, id]
    );
    res.json({ message: 'Financial record synchronized' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating financial record' });
  }
};
