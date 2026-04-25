const pool = require('../config/database');

exports.getSettings = async (req, res) => {
  try {
    const [settings] = await pool.query('SELECT * FROM system_settings ORDER BY setting_key');
    
    const settingsObj = {};
    settings.forEach(s => {
      let value = s.setting_value;
      if (s.setting_type === 'boolean') value = value === 'true';
      else if (s.setting_type === 'number') value = Number(value);
      else if (s.setting_type === 'json') value = JSON.parse(value);
      settingsObj[s.setting_key] = value;
    });

    res.json({ success: true, data: settingsObj });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取设置失败', error: error.message });
  }
};

exports.updateSettings = async (req, res) => {
  const settings = req.body;

  try {
    for (const [key, value] of Object.entries(settings)) {
      let strValue = value;
      let type = 'string';

      if (typeof value === 'boolean') {
        strValue = value ? 'true' : 'false';
        type = 'boolean';
      } else if (typeof value === 'number') {
        strValue = String(value);
        type = 'number';
      } else if (typeof value === 'object') {
        strValue = JSON.stringify(value);
        type = 'json';
      }

      await pool.query(
        'INSERT INTO system_settings (setting_key, setting_value, setting_type) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE setting_value = ?, setting_type = ?',
        [key, strValue, type, strValue, type]
      );
    }

    res.json({ success: true, message: '设置更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新设置失败', error: error.message });
  }
};

exports.getDepartments = async (req, res) => {
  try {
    const [departments] = await pool.query('SELECT * FROM departments WHERE status = ?', ['active']);
    res.json({ success: true, data: departments });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取部门列表失败', error: error.message });
  }
};

exports.createDepartment = async (req, res) => {
  const { name, code, parent_id, manager_id, description } = req.body;

  try {
    const [result] = await pool.query(
      'INSERT INTO departments (name, code, parent_id, manager_id, description) VALUES (?, ?, ?, ?, ?)',
      [name, code, parent_id, manager_id, description]
    );

    res.status(201).json({ success: true, message: '部门创建成功', data: { id: result.insertId } });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建部门失败', error: error.message });
  }
};

exports.updateDepartment = async (req, res) => {
  const { name, code, parent_id, manager_id, description, status } = req.body;

  try {
    await pool.query(
      'UPDATE departments SET name = ?, code = ?, parent_id = ?, manager_id = ?, description = ?, status = ? WHERE id = ?',
      [name, code, parent_id, manager_id, description, status, req.params.id]
    );

    res.json({ success: true, message: '部门更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新部门失败', error: error.message });
  }
};

exports.deleteDepartment = async (req, res) => {
  try {
    await pool.query('DELETE FROM departments WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: '部门删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除部门失败', error: error.message });
  }
};
