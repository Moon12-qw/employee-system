const pool = require('../config/database');

exports.getEmployees = async (req, res) => {
  const { page = 1, limit = 20, search, department_id, status } = req.query;
  const offset = (page - 1) * limit;

  try {
    let query = 'SELECT e.*, d.name as department_name FROM employees e LEFT JOIN departments d ON e.department_id = d.id WHERE 1=1';
    let countQuery = 'SELECT COUNT(*) as total FROM employees e WHERE 1=1';
    const params = [];
    const countParams = [];

    if (search) {
      query += ' AND (e.first_name LIKE ? OR e.employee_no LIKE ? OR e.email LIKE ?)';
      countQuery += ' AND (e.first_name LIKE ? OR e.employee_no LIKE ? OR e.email LIKE ?)';
      const searchPattern = `%${search}%`;
      params.push(searchPattern, searchPattern, searchPattern);
      countParams.push(searchPattern, searchPattern, searchPattern);
    }

    if (department_id) {
      query += ' AND e.department_id = ?';
      countQuery += ' AND e.department_id = ?';
      params.push(department_id);
      countParams.push(department_id);
    }

    if (status) {
      query += ' AND e.status = ?';
      countQuery += ' AND e.status = ?';
      params.push(status);
      countParams.push(status);
    }

    query += ' ORDER BY e.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [employees] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    res.json({
      success: true,
      data: {
        employees,
        pagination: {
          total: countResult[0].total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(countResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取员工列表失败', error: error.message });
  }
};

exports.getEmployee = async (req, res) => {
  try {
    const [employees] = await pool.query(
      'SELECT e.*, d.name as department_name FROM employees e LEFT JOIN departments d ON e.department_id = d.id WHERE e.id = ?',
      [req.params.id]
    );

    if (employees.length === 0) {
      return res.status(404).json({ success: false, message: '员工不存在' });
    }

    res.json({ success: true, data: employees[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取员工信息失败', error: error.message });
  }
};

exports.createEmployee = async (req, res) => {
  const {
    employee_no, first_name, last_name, gender, birth_date, id_card, phone, email,
    department_id, position, job_level, hire_date, status, address, emergency_contact,
    emergency_phone, education, major, bank_account, bank_name
  } = req.body;

  try {
    const [existing] = await pool.query('SELECT id FROM employees WHERE employee_no = ?', [employee_no]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: '工号已存在' });
    }

    const [result] = await pool.query(
      `INSERT INTO employees (employee_no, first_name, last_name, gender, birth_date, id_card, phone, email, department_id, position, job_level, hire_date, status, address, emergency_contact, emergency_phone, education, major, bank_account, bank_name)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [employee_no, first_name, last_name, gender, birth_date, id_card, phone, email, department_id, position, job_level, hire_date, status || 'active', address, emergency_contact, emergency_phone, education, major, bank_account, bank_name]
    );

    const [employee] = await pool.query('SELECT * FROM employees WHERE id = ?', [result.insertId]);

    res.status(201).json({ success: true, message: '员工创建成功', data: employee[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建员工失败', error: error.message });
  }
};

exports.updateEmployee = async (req, res) => {
  const {
    first_name, last_name, gender, birth_date, id_card, phone, email,
    department_id, position, job_level, hire_date, resignation_date, status, address,
    emergency_contact, emergency_phone, education, major, bank_account, bank_name
  } = req.body;

  try {
    await pool.query(
      `UPDATE employees SET first_name = ?, last_name = ?, gender = ?, birth_date = ?, id_card = ?, 
       phone = ?, email = ?, department_id = ?, position = ?, job_level = ?, hire_date = ?, 
       resignation_date = ?, status = ?, address = ?, emergency_contact = ?, emergency_phone = ?, 
       education = ?, major = ?, bank_account = ?, bank_name = ? WHERE id = ?`,
      [first_name, last_name, gender, birth_date, id_card, phone, email, department_id, position, job_level, hire_date, resignation_date, status, address, emergency_contact, emergency_phone, education, major, bank_account, bank_name, req.params.id]
    );

    const [employee] = await pool.query('SELECT * FROM employees WHERE id = ?', [req.params.id]);

    res.json({ success: true, message: '员工更新成功', data: employee[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新员工失败', error: error.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    await pool.query('DELETE FROM employees WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: '员工删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除员工失败', error: error.message });
  }
};

exports.getStatistics = async (req, res) => {
  try {
    const [total] = await pool.query('SELECT COUNT(*) as count FROM employees WHERE status = ?', ['active']);
    const [departments] = await pool.query('SELECT COUNT(DISTINCT department_id) as count FROM employees WHERE department_id IS NOT NULL');
    const [newThisMonth] = await pool.query('SELECT COUNT(*) as count FROM employees WHERE hire_date >= DATE_FORMAT(NOW(), "%Y-%m-01")');
    const [resignedThisMonth] = await pool.query('SELECT COUNT(*) as count FROM employees WHERE resignation_date >= DATE_FORMAT(NOW(), "%Y-%m-01")');

    const [deptStats] = await pool.query(`
      SELECT d.name, COUNT(e.id) as count 
      FROM departments d 
      LEFT JOIN employees e ON d.id = e.department_id AND e.status = 'active'
      GROUP BY d.id, d.name
      ORDER BY count DESC
    `);

    res.json({
      success: true,
      data: {
        total: total[0].count,
        departments: departments[0].count,
        newThisMonth: newThisMonth[0].count,
        resignedThisMonth: resignedThisMonth[0].count,
        byDepartment: deptStats
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取统计失败', error: error.message });
  }
};
