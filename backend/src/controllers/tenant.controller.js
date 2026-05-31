import pool from '../config/database.js';

// Admin: Get resident directory
export const getTenants = async (req, res) => {
  try {
    const [rows] = await pool.execute(
      `SELECT t.*, u.username as user_name, u.email as contact_email, p.title as property_title 
       FROM tenants t 
       JOIN users u ON t.user_id = u.id 
       LEFT JOIN properties p ON t.property_id = p.id`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching resident directory' });
  }
};

// Admin: Onboard resident
export const onboardTenant = async (req, res) => {
  const { user_id, property_id, lease_start, lease_end, monthly_rent, status } = req.body;
  const profile_image = req.file ? req.file.path.replace(/\\/g, '/') : null;

  try {
    const [result] = await pool.execute(
      `INSERT INTO tenants (user_id, property_id, lease_start, lease_end, monthly_rent, status) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [user_id, property_id, lease_start, lease_end, monthly_rent, status]
    );
    
    // Update user profile image if provided
    if (profile_image) {
      await pool.execute('UPDATE users SET profile_image = ? WHERE id = ?', [profile_image, user_id]);
    }

    // Update property status if assigned
    if (property_id) {
        await pool.execute('UPDATE properties SET status = "Occupied" WHERE id = ?', [property_id]);
    }

    res.status(201).json({ message: 'Resident successfully onboarded', tenantId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error during resident onboarding' });
  }
};

// Admin: Update resident
export const updateTenant = async (req, res) => {
  const { id } = req.params;
  const { property_id, lease_start, lease_end, monthly_rent, status } = req.body;
  const profile_image = req.file ? req.file.path.replace(/\\/g, '/') : null;

  try {
    await pool.execute(
      `UPDATE tenants SET property_id=?, lease_start=?, lease_end=?, monthly_rent=?, status=? WHERE id=?`,
      [property_id, lease_start, lease_end, monthly_rent, status, id]
    );

    if (profile_image) {
        // Need to find user_id first
        const [tenantRows] = await pool.execute('SELECT user_id FROM tenants WHERE id = ?', [id]);
        if (tenantRows.length > 0) {
            await pool.execute('UPDATE users SET profile_image = ? WHERE id = ?', [profile_image, tenantRows[0].user_id]);
        }
    }

    res.json({ message: 'Resident record updated' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating resident record' });
  }
};
