import pool from '../config/database.js';

class Property {
  static async findAll(filters = {}) {
    const { city, type, category_id, search } = filters;
    let query = `SELECT p.*, c.name as category_name 
                 FROM properties p 
                 LEFT JOIN property_categories c ON p.category_id = c.id 
                 WHERE 1=1`;
    const params = [];

    if (city) { query += " AND p.city = ?"; params.push(city); }
    if (type) { query += " AND p.type = ?"; params.push(type); }
    if (category_id) { query += " AND p.category_id = ?"; params.push(category_id); }
    if (search) { 
      query += " AND (p.title LIKE ? OR p.location_area LIKE ?)"; 
      params.push(`%${search}%`, `%${search}%`); 
    }

    query += " ORDER BY p.id DESC";
    const [rows] = await pool.execute(query, params);
    return rows;
  }

  static async findById(id) {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name, a.full_name as agent_name, a.cell_no as agent_phone 
       FROM properties p 
       LEFT JOIN property_categories c ON p.category_id = c.id 
       LEFT JOIN agents a ON p.agent_id = a.id 
       WHERE p.id = ?`, [id]
    );
    return rows[0];
  }

  static async create(data) {
    const fields = ['title', 'price', 'type', 'status', 'location_area', 'city', 'category_id', 'bedrooms', 'area_size', 'description', 'agent_id'];
    const placeholders = fields.map(() => '?').join(', ');
    const values = fields.map(f => data[f]);
    
    const [result] = await pool.execute(
      `INSERT INTO properties (${fields.join(', ')}) VALUES (${placeholders})`,
      values
    );
    return result.insertId;
  }

  static validate(data) {
    const errors = [];
    if (!data.title || data.title.length < 5) errors.push('Title must be at least 5 characters');
    if (!data.price || isNaN(data.price)) errors.push('Valid price is required');
    if (!['Rent', 'Sale'].includes(data.type)) errors.push('Type must be Rent or Sale');
    if (!data.city) errors.push('City is required');
    return { isValid: errors.length === 0, errors };
  }
}

export default Property;
