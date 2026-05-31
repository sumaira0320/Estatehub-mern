import pool from '../config/database.js';

// Public: Get all properties with filters
export const getProperties = async (req, res) => {
  const { city, type, category_id, search } = req.query;
  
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

  try {
    const [rows] = await pool.execute(query, params);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching properties' });
  }
};

// Public: Get single property details
export const getPropertyById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await pool.execute(
      `SELECT p.*, c.name as category_name, a.full_name as agent_name, a.cell_no as agent_phone 
       FROM properties p 
       LEFT JOIN property_categories c ON p.category_id = c.id 
       LEFT JOIN agents a ON p.agent_id = a.id 
       WHERE p.id = ?`, [id]
    );
    if (rows.length === 0) return res.status(404).json({ message: 'Property not found' });
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching property details' });
  }
};

// Admin: Add new property
export const addProperty = async (req, res) => {
  const { title, price, type, status, location_area, city, category_id, bedrooms, area_size, description, agent_id } = req.body;
  const main_image = req.file ? req.file.path.replace(/\\/g, '/') : 'default_property.png';
  
  try {
    const [result] = await pool.execute(
      `INSERT INTO properties (title, price, type, status, location_area, city, category_id, bedrooms, area_size, description, agent_id, main_image) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [title, price, type, status, location_area, city, category_id, bedrooms, area_size, description, agent_id, main_image]
    );
    
    // Log activity
    await pool.execute('INSERT INTO activity_logs (user_id, action) VALUES (?, ?)', [req.user.id, `Added new property: ${title}`]);
    
    res.status(201).json({ message: 'Property listing published', propertyId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error publishing property' });
  }
};

// Admin: Update property
export const updateProperty = async (req, res) => {
  const { id } = req.params;
  const { title, price, type, status, location_area, city, category_id, bedrooms, area_size, description, agent_id } = req.body;
  
  let query = `UPDATE properties SET title=?, price=?, type=?, status=?, location_area=?, city=?, category_id=?, bedrooms=?, area_size=?, description=?, agent_id=?`;
  const params = [title, price, type, status, location_area, city, category_id, bedrooms, area_size, description, agent_id];

  if (req.file) {
    query += `, main_image=?`;
    params.push(req.file.path.replace(/\\/g, '/'));
  }

  query += ` WHERE id=?`;
  params.push(id);

  try {
    await pool.execute(query, params);
    res.json({ message: 'Property listing updated' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating property' });
  }
};

// Admin: Delete property
export const deleteProperty = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.execute('DELETE FROM properties WHERE id = ?', [id]);
    res.json({ message: 'Property listing removed' });
  } catch (error) {
    res.status(500).json({ message: 'Error removing property' });
  }
};
