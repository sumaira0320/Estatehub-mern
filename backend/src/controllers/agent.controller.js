import pool from '../config/database.js';

// Public: Get all experts
export const getAgents = async (req, res) => {
  try {
    const [rows] = await pool.execute('SELECT * FROM agents ORDER BY rating DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching expert network' });
  }
};

// Admin: Onboard expert
export const addAgent = async (req, res) => {
  const { full_name, email, cell_no, cnic, operational_area, office_address, experience, rating, specialization, commission, status, bio } = req.body;
  const profile_image = req.file ? req.file.path.replace(/\\/g, '/') : 'default_agent.png';
  
  try {
    const [result] = await pool.execute(
      `INSERT INTO agents (full_name, email, cell_no, cnic, operational_area, office_address, experience, rating, specialization, commission, status, bio, profile_image) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [full_name, email, cell_no, cnic, operational_area, office_address, experience, rating, specialization, commission, status, bio, profile_image]
    );
    res.status(201).json({ message: 'Expert successfully onboarded', agentId: result.insertId });
  } catch (error) {
    res.status(500).json({ message: 'Error during expert onboarding' });
  }
};

// Admin: Update expert
export const updateAgent = async (req, res) => {
  const { id } = req.params;
  const { full_name, email, cell_no, cnic, operational_area, office_address, experience, rating, specialization, commission, status, bio } = req.body;
  
  let query = `UPDATE agents SET full_name=?, email=?, cell_no=?, cnic=?, operational_area=?, office_address=?, experience=?, rating=?, specialization=?, commission=?, status=?, bio=?`;
  const params = [full_name, email, cell_no, cnic, operational_area, office_address, experience, rating, specialization, commission, status, bio];

  if (req.file) {
    query += `, profile_image=?`;
    params.push(req.file.path.replace(/\\/g, '/'));
  }

  query += ` WHERE id=?`;
  params.push(id);

  try {
    await pool.execute(query, params);
    res.json({ message: 'Expert identity synchronized' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating expert record' });
  }
};

// Admin: Remove expert
export const deleteAgent = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.execute('DELETE FROM agents WHERE id = ?', [id]);
    res.json({ message: 'Expert record purged from network' });
  } catch (error) {
    res.status(500).json({ message: 'Error purging expert record' });
  }
};
