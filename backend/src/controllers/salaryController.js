const pool = require('../config/database');

exports.getSalaryRecords = async (req, res) => {
  const { page = 1, limit = 20, employee_id, period, status } = req.query;
  const offset = (page - 1) * limit;

  try {
    let query = `SELECT sr.*, e.first_name, e.last_name, e.employee_no, d.name as department_name, e.position, e.job_level as salary_level
                 FROM salary_records sr 
                 LEFT JOIN employees e ON sr.employee_id = e.id 
                 LEFT JOIN departments d ON e.department_id = d.id WHERE 1=1`;
    let countQuery = `SELECT COUNT(*) as total FROM salary_records sr WHERE 1=1`;
    const params = [];
    const countParams = [];

    if (employee_id) {
      query += ' AND sr.employee_id = ?';
      countQuery += ' AND sr.employee_id = ?';
      params.push(employee_id);
      countParams.push(employee_id);
    }

    if (period) {
      query += ' AND sr.period = ?';
      countQuery += ' AND sr.period = ?';
      params.push(period);
      countParams.push(period);
    }

    if (status) {
      query += ' AND sr.status = ?';
      countQuery += ' AND sr.status = ?';
      params.push(status);
      countParams.push(status);
    }

    query += ' ORDER BY sr.period DESC, sr.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [records] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    res.json({
      success: true,
      data: {
        records,
        pagination: {
          total: countResult[0].total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(countResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取薪资记录失败', error: error.message });
  }
};

exports.getSalaryRecord = async (req, res) => {
  try {
    const [records] = await pool.query(
      `SELECT sr.*, e.first_name, e.employee_no, e.bank_account, e.bank_name 
       FROM salary_records sr 
       LEFT JOIN employees e ON sr.employee_id = e.id 
       WHERE sr.id = ?`,
      [req.params.id]
    );

    if (records.length === 0) {
      return res.status(404).json({ success: false, message: '薪资记录不存在' });
    }

    const [items] = await pool.query('SELECT * FROM salary_items WHERE salary_record_id = ?', [req.params.id]);

    res.json({ success: true, data: { ...records[0], items } });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取薪资详情失败', error: error.message });
  }
};

exports.createSalaryRecord = async (req, res) => {
  const {
    employee_id, period, base_salary, performance_bonus, overtime_pay, allowance,
    deduction, social_security, housing_fund, tax, total_salary, net_salary, payment_date, remark, items
  } = req.body;

  try {
    const [existing] = await pool.query('SELECT id FROM salary_records WHERE employee_id = ? AND period = ?', [employee_id, period]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: '该员工该周期的薪资记录已存在' });
    }

    const [result] = await pool.query(
      `INSERT INTO salary_records (employee_id, period, base_salary, performance_bonus, overtime_pay, allowance, deduction, social_security, housing_fund, tax, total_salary, net_salary, payment_date, remark, status) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [employee_id, period, base_salary, performance_bonus || 0, overtime_pay || 0, allowance || 0, deduction || 0, social_security || 0, housing_fund || 0, tax || 0, total_salary, net_salary, payment_date, remark, 'draft']
    );

    if (items && items.length > 0) {
      const itemValues = items.map(item => [result.insertId, item.name, item.type, item.amount, item.description || '']);
      await pool.query(
        'INSERT INTO salary_items (salary_record_id, name, type, amount, description) VALUES ?',
        [itemValues]
      );
    }

    res.status(201).json({ success: true, message: '薪资记录创建成功', data: { id: result.insertId } });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建薪资记录失败', error: error.message });
  }
};

exports.updateSalaryRecord = async (req, res) => {
  const {
    base_salary, performance_bonus, overtime_pay, allowance, deduction,
    social_security, housing_fund, tax, total_salary, net_salary, payment_date, status, remark, items
  } = req.body;

  try {
    await pool.query(
      `UPDATE salary_records SET base_salary = ?, performance_bonus = ?, overtime_pay = ?, allowance = ?, 
       deduction = ?, social_security = ?, housing_fund = ?, tax = ?, total_salary = ?, net_salary = ?, 
       payment_date = ?, status = ?, remark = ? WHERE id = ?`,
      [base_salary, performance_bonus, overtime_pay, allowance, deduction, social_security, housing_fund, tax, total_salary, net_salary, payment_date, status, remark, req.params.id]
    );

    if (items) {
      await pool.query('DELETE FROM salary_items WHERE salary_record_id = ?', [req.params.id]);
      
      const itemValues = items.map(item => [req.params.id, item.name, item.type, item.amount, item.description || '']);
      await pool.query(
        'INSERT INTO salary_items (salary_record_id, name, type, amount, description) VALUES ?',
        [itemValues]
      );
    }

    res.json({ success: true, message: '薪资记录更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新薪资记录失败', error: error.message });
  }
};

exports.deleteSalaryRecord = async (req, res) => {
  try {
    await pool.query('DELETE FROM salary_records WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: '薪资记录删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除薪资记录失败', error: error.message });
  }
};

exports.getStatistics = async (req, res) => {
  const { period } = req.query;

  try {
    let whereClause = '';
    const params = [];

    if (period) {
      whereClause = ' WHERE period = ?';
      params.push(period);
    }

    const [stats] = await pool.query(`
      SELECT 
        COUNT(*) as total_employees,
        SUM(total_salary) as total_payroll,
        AVG(net_salary) as avg_salary,
        MAX(net_salary) as max_salary,
        MIN(net_salary) as min_salary
      FROM salary_records ${whereClause}
    `, params);

    res.json({ success: true, data: stats[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取统计失败', error: error.message });
  }
};
