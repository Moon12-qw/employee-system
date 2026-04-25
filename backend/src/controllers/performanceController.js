const pool = require('../config/database');

exports.getReviews = async (req, res) => {
  const { page = 1, limit = 20, employee_id, period, status } = req.query;
  const offset = (page - 1) * limit;

  try {
    let query = `SELECT pr.*, e.first_name, e.last_name, e.employee_no, d.name as department_name, e.position, u.username as reviewer_name 
                 FROM performance_reviews pr 
                 LEFT JOIN employees e ON pr.employee_id = e.id 
                 LEFT JOIN departments d ON e.department_id = d.id
                 LEFT JOIN users u ON pr.reviewer_id = u.id WHERE 1=1`;
    let countQuery = `SELECT COUNT(*) as total FROM performance_reviews pr WHERE 1=1`;
    const params = [];
    const countParams = [];

    if (employee_id) {
      query += ' AND pr.employee_id = ?';
      countQuery += ' AND pr.employee_id = ?';
      params.push(employee_id);
      countParams.push(employee_id);
    }

    if (period) {
      query += ' AND pr.period = ?';
      countQuery += ' AND pr.period = ?';
      params.push(period);
      countParams.push(period);
    }

    if (status) {
      query += ' AND pr.status = ?';
      countQuery += ' AND pr.status = ?';
      params.push(status);
      countParams.push(status);
    }

    query += ' ORDER BY pr.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [reviews] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    res.json({
      success: true,
      data: {
        reviews,
        pagination: {
          total: countResult[0].total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(countResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取考核列表失败', error: error.message });
  }
};

exports.getReview = async (req, res) => {
  try {
    const [reviews] = await pool.query(
      `SELECT pr.*, e.first_name, e.last_name, e.employee_no, d.name as department_name, e.position, u.username as reviewer_name 
       FROM performance_reviews pr 
       LEFT JOIN employees e ON pr.employee_id = e.id 
       LEFT JOIN departments d ON e.department_id = d.id
       LEFT JOIN users u ON pr.reviewer_id = u.id 
       WHERE pr.id = ?`,
      [req.params.id]
    );

    if (reviews.length === 0) {
      return res.status(404).json({ success: false, message: '考核不存在' });
    }

    const [metrics] = await pool.query('SELECT * FROM performance_metrics WHERE review_id = ?', [req.params.id]);

    res.json({ success: true, data: { ...reviews[0], metrics } });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取考核详情失败', error: error.message });
  }
};

exports.createReview = async (req, res) => {
  const { employee_id, reviewer_id, period, start_date, end_date, self_evaluation, manager_evaluation, metrics } = req.body;

  try {
    const [result] = await pool.query(
      'INSERT INTO performance_reviews (employee_id, reviewer_id, period, start_date, end_date, self_evaluation, manager_evaluation, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [employee_id, reviewer_id, period, start_date, end_date, self_evaluation, manager_evaluation, 'in_progress']
    );

    const reviewId = result.insertId;

    if (metrics && metrics.length > 0) {
      const metricValues = metrics.map(m => [reviewId, m.name, m.description, m.weight, m.score || null, m.comment || null]);
      await pool.query(
        'INSERT INTO performance_metrics (review_id, name, description, weight, score, comment) VALUES ?',
        [metricValues]
      );
    }

    res.status(201).json({ success: true, message: '考核创建成功', data: { id: reviewId } });
  } catch (error) {
    res.status(500).json({ success: false, message: '创建考核失败', error: error.message });
  }
};

exports.updateReview = async (req, res) => {
  const { total_score, rating, self_evaluation, manager_evaluation, strengths, weaknesses, improvement_plan, status, metrics } = req.body;

  try {
    await pool.query(
      `UPDATE performance_reviews SET total_score = ?, rating = ?, self_evaluation = ?, 
       manager_evaluation = ?, strengths = ?, weaknesses = ?, improvement_plan = ?, status = ? 
       WHERE id = ?`,
      [total_score, rating, self_evaluation, manager_evaluation, strengths, weaknesses, improvement_plan, status, req.params.id]
    );

    if (metrics) {
      await pool.query('DELETE FROM performance_metrics WHERE review_id = ?', [req.params.id]);
      
      const metricValues = metrics.map(m => [req.params.id, m.name, m.description, m.weight, m.score || null, m.comment || null]);
      await pool.query(
        'INSERT INTO performance_metrics (review_id, name, description, weight, score, comment) VALUES ?',
        [metricValues]
      );
    }

    res.json({ success: true, message: '考核更新成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '更新考核失败', error: error.message });
  }
};

exports.deleteReview = async (req, res) => {
  try {
    await pool.query('DELETE FROM performance_reviews WHERE id = ?', [req.params.id]);
    res.json({ success: true, message: '考核删除成功' });
  } catch (error) {
    res.status(500).json({ success: false, message: '删除考核失败', error: error.message });
  }
};

exports.getStatistics = async (req, res) => {
  try {
    const [stats] = await pool.query(`
      SELECT 
        COUNT(*) as total_reviews,
        AVG(total_score) as avg_score,
        SUM(CASE WHEN rating = 'A' THEN 1 ELSE 0 END) as count_a,
        SUM(CASE WHEN rating = 'B' THEN 1 ELSE 0 END) as count_b,
        SUM(CASE WHEN rating = 'C' THEN 1 ELSE 0 END) as count_c,
        SUM(CASE WHEN rating = 'D' THEN 1 ELSE 0 END) as count_d,
        SUM(CASE WHEN rating = 'E' THEN 1 ELSE 0 END) as count_e
      FROM performance_reviews WHERE status = 'completed'
    `);

    res.json({ success: true, data: stats[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取统计失败', error: error.message });
  }
};
