const pool = require('../config/database');

exports.getAttendanceRecords = async (req, res) => {
  const { page = 1, limit = 20, employee_id, date, status } = req.query;
  const offset = (page - 1) * limit;

  try {
    let query = `SELECT ar.*, e.first_name, e.last_name, e.employee_no, d.name as department_name 
                 FROM attendance_records ar 
                 LEFT JOIN employees e ON ar.employee_id = e.id 
                 LEFT JOIN departments d ON e.department_id = d.id WHERE 1=1`;
    let countQuery = `SELECT COUNT(*) as total FROM attendance_records ar WHERE 1=1`;
    const params = [];
    const countParams = [];

    if (employee_id) {
      query += ' AND ar.employee_id = ?';
      countQuery += ' AND ar.employee_id = ?';
      params.push(employee_id);
      countParams.push(employee_id);
    }

    if (date) {
      query += ' AND ar.date = ?';
      countQuery += ' AND ar.date = ?';
      params.push(date);
      countParams.push(date);
    }

    if (status) {
      query += ' AND ar.status = ?';
      countQuery += ' AND ar.status = ?';
      params.push(status);
      countParams.push(status);
    }

    query += ' ORDER BY ar.date DESC LIMIT ? OFFSET ?';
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
    res.status(500).json({ success: false, message: '获取考勤记录失败', error: error.message });
  }
};

exports.checkIn = async (req, res) => {
  const { employee_id, check_in_time } = req.body;
  const date = new Date().toISOString().split('T')[0];

  try {
    const [existing] = await pool.query('SELECT id FROM attendance_records WHERE employee_id = ? AND date = ?', [employee_id, date]);

    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: '今天已签到' });
    }

    const [result] = await pool.query(
      'INSERT INTO attendance_records (employee_id, date, check_in_time, status) VALUES (?, ?, ?, ?)',
      [employee_id, date, check_in_time || new Date(), 'normal']
    );

    res.status(201).json({ success: true, message: '签到成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '签到失败', error: error.message });
  }
};

exports.checkOut = async (req, res) => {
  const { employee_id, check_out_time } = req.body;
  const date = new Date().toISOString().split('T')[0];

  try {
    const [result] = await pool.query(
      'UPDATE attendance_records SET check_out_time = ? WHERE employee_id = ? AND date = ?',
      [check_out_time || new Date(), employee_id, date]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: '今天未签到' });
    }

    res.json({ success: true, message: '签退成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '签退失败', error: error.message });
  }
};

exports.getStatistics = async (req, res) => {
  const { employee_id, month } = req.query;

  try {
    let whereClause = '';
    const params = [];

    if (employee_id) {
      whereClause += ' AND employee_id = ?';
      params.push(employee_id);
    }

    if (month) {
      whereClause += ' AND DATE_FORMAT(date, "%Y-%m") = ?';
      params.push(month);
    }

    const [stats] = await pool.query(`
      SELECT 
        COUNT(*) as total_days,
        SUM(CASE WHEN status = 'normal' THEN 1 ELSE 0 END) as normal_days,
        SUM(CASE WHEN status = 'late' THEN 1 ELSE 0 END) as late_days,
        SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absent_days,
        SUM(CASE WHEN status = 'leave' THEN 1 ELSE 0 END) as leave_days,
        AVG(work_hours) as avg_work_hours
      FROM attendance_records
      WHERE 1=1 ${whereClause}
    `, params);

    res.json({ success: true, data: stats[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取考勤统计失败', error: error.message });
  }
};

exports.updateRecord = async (req, res) => {
  const { check_in_time, check_out_time, status, remark } = req.body;

  try {
    await pool.query(
      'UPDATE attendance_records SET check_in_time = ?, check_out_time = ?, status = ?, remark = ? WHERE id = ?',
      [check_in_time, check_out_time, status, remark, req.params.id]
    );

    res.json({ success: true, message: '考勤记录更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新考勤记录失败', error: error.message });
  }
};
