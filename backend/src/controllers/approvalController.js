const pool = require('../config/database');

exports.getApprovals = async (req, res) => {
  const { page = 1, limit = 20, applicant_id, status, approval_type } = req.query;
  const offset = (page - 1) * limit;

  try {
    let query = `SELECT a.*, u.username as applicant_name 
                 FROM approvals a 
                 LEFT JOIN users u ON a.applicant_id = u.id WHERE 1=1`;
    let countQuery = `SELECT COUNT(*) as total FROM approvals a WHERE 1=1`;
    const params = [];
    const countParams = [];

    if (applicant_id) {
      query += ' AND a.applicant_id = ?';
      countQuery += ' AND a.applicant_id = ?';
      params.push(applicant_id);
      countParams.push(applicant_id);
    }

    if (status) {
      query += ' AND a.status = ?';
      countQuery += ' AND a.status = ?';
      params.push(status);
      countParams.push(status);
    }

    if (approval_type) {
      query += ' AND a.approval_type = ?';
      countQuery += ' AND a.approval_type = ?';
      params.push(approval_type);
      countParams.push(approval_type);
    }

    query += ' ORDER BY a.created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), offset);

    const [approvals] = await pool.query(query, params);
    const [countResult] = await pool.query(countQuery, countParams);

    res.json({
      success: true,
      data: {
        approvals,
        pagination: {
          total: countResult[0].total,
          page: parseInt(page),
          limit: parseInt(limit),
          totalPages: Math.ceil(countResult[0].total / limit)
        }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取审批列表失败', error: error.message });
  }
};

exports.getApproval = async (req, res) => {
  try {
    const [approvals] = await pool.query(
      `SELECT a.*, u.username as applicant_name 
       FROM approvals a 
       LEFT JOIN users u ON a.applicant_id = u.id 
       WHERE a.id = ?`,
      [req.params.id]
    );

    if (approvals.length === 0) {
      return res.status(404).json({ success: false, message: '审批不存在' });
    }

    const [flows] = await pool.query(
      `SELECT af.*, u.username as approver_name 
       FROM approval_flows af 
       LEFT JOIN users u ON af.approver_id = u.id 
       WHERE af.approval_id = ? 
       ORDER BY af.step_order ASC`,
      [req.params.id]
    );

    res.json({ success: true, data: { ...approvals[0], flows } });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取审批详情失败', error: error.message });
  }
};

exports.createApproval = async (req, res) => {
  const { title, approval_type, content, attachment, flows } = req.body;
  const applicant_id = req.user.id;

  try {
    const [result] = await pool.query(
      'INSERT INTO approvals (title, applicant_id, approval_type, content, attachment, status, current_approver_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [title, applicant_id, approval_type, content, attachment, 'pending', flows?.[0]?.approver_id || null]
    );

    const approvalId = result.insertId;

    if (flows && flows.length > 0) {
      const flowValues = flows.map((flow, index) => [approvalId, flow.approver_id, index + 1, 'pending']);
      await pool.query(
        'INSERT INTO approval_flows (approval_id, approver_id, step_order, status) VALUES ?',
        [flowValues]
      );
    }

    res.status(201).json({ success: true, message: '审批申请提交成功', data: { id: approvalId } });
  } catch (error) {
    res.status(500).json({ success: false, message: '提交审批失败', error: error.message });
  }
};

exports.approve = async (req, res) => {
  const { status, comment } = req.body;
  const approver_id = req.user.id;

  try {
    await pool.query(
      'UPDATE approval_flows SET status = ?, comment = ?, approved_at = NOW() WHERE approval_id = ? AND approver_id = ? AND status = ?',
      [status, comment, req.params.id, approver_id, 'pending']
    );

    const [flows] = await pool.query(
      'SELECT * FROM approval_flows WHERE approval_id = ? ORDER BY step_order ASC',
      [req.params.id]
    );

    const currentFlow = flows.find(f => f.approver_id === approver_id);
    const nextFlow = flows.find(f => f.step_order === currentFlow.step_order + 1);

    if (status === 'rejected') {
      await pool.query('UPDATE approvals SET status = ? WHERE id = ?', ['rejected', req.params.id]);
    } else if (nextFlow) {
      await pool.query(
        'UPDATE approvals SET current_approver_id = ? WHERE id = ?',
        [nextFlow.approver_id, req.params.id]
      );
    } else {
      await pool.query('UPDATE approvals SET status = ?, current_approver_id = NULL WHERE id = ?', ['approved', req.params.id]);
    }

    res.json({ success: true, message: '审批完成' });
  } catch (error) {
    res.status(500).json({ success: false, message: '审批失败', error: error.message });
  }
};

exports.cancelApproval = async (req, res) => {
  try {
    const [approvals] = await pool.query('SELECT applicant_id, status FROM approvals WHERE id = ?', [req.params.id]);
    
    if (approvals.length === 0) {
      return res.status(404).json({ success: false, message: '审批不存在' });
    }

    if (approvals[0].applicant_id !== req.user.id) {
      return res.status(403).json({ success: false, message: '只能取消自己的审批' });
    }

    if (approvals[0].status !== 'pending') {
      return res.status(400).json({ success: false, message: '只能取消待审批的申请' });
    }

    await pool.query('UPDATE approvals SET status = ? WHERE id = ?', ['cancelled', req.params.id]);

    res.json({ success: true, message: '审批已取消' });
  } catch (error) {
    res.status(500).json({ success: false, message: '取消审批失败', error: error.message });
  }
};

exports.getMyPendingApprovals = async (req, res) => {
  try {
    const [approvals] = await pool.query(
      `SELECT a.*, u.username as applicant_name 
       FROM approvals a 
       LEFT JOIN users u ON a.applicant_id = u.id 
       WHERE a.current_approver_id = ? AND a.status = 'pending'
       ORDER BY a.created_at DESC`,
      [req.user.id]
    );

    res.json({ success: true, data: approvals });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取待审批列表失败', error: error.message });
  }
};
