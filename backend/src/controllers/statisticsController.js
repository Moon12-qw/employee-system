const pool = require('../config/database');

exports.getStatistics = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    // 获取总员工数
    const [employeeResult] = await pool.query(
      'SELECT COUNT(*) as total FROM employees WHERE status = ?',
      ['active']
    );
    const totalEmployees = employeeResult[0].total;

    // 获取上月和本月出勤数据
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    const lastMonth = currentMonth === 1 ? 12 : currentMonth - 1;
    const lastMonthYear = currentMonth === 1 ? currentYear - 1 : currentYear;

    const [attendanceThisMonth] = await pool.query(
      `SELECT 
        COUNT(*) as total_days,
        SUM(CASE WHEN status = 'normal' THEN 1 ELSE 0 END) as normal_days,
        SUM(CASE WHEN status = 'late' THEN 1 ELSE 0 END) as late_days,
        SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absent_days,
        AVG(CASE WHEN check_out_time IS NOT NULL AND check_in_time IS NOT NULL 
          THEN TIMESTAMPDIFF(HOUR, check_in_time, check_out_time) END) as avg_hours
      FROM attendance_records 
      WHERE MONTH(date) = ? AND YEAR(date) = ?`,
      [currentMonth, currentYear]
    );

    const [attendanceLastMonth] = await pool.query(
      `SELECT 
        COUNT(*) as total_days,
        SUM(CASE WHEN status = 'normal' THEN 1 ELSE 0 END) as normal_days,
        SUM(CASE WHEN status = 'late' THEN 1 ELSE 0 END) as late_days,
        SUM(CASE WHEN status = 'absent' THEN 1 ELSE 0 END) as absent_days
      FROM attendance_records 
      WHERE MONTH(date) = ? AND YEAR(date) = ?`,
      [lastMonth, lastMonthYear]
    );

    const attendanceRate = attendanceThisMonth[0].total_days > 0
      ? ((attendanceThisMonth[0].normal_days / attendanceThisMonth[0].total_days) * 100).toFixed(1)
      : 0;

    const lastAttendanceRate = attendanceLastMonth[0].total_days > 0
      ? ((attendanceLastMonth[0].normal_days / attendanceLastMonth[0].total_days) * 100)
      : 0;

    const attendanceRateTrend = (attendanceRate - lastAttendanceRate).toFixed(1);

    // 获取待审批数量
    let pendingApprovals = 0;
    if (role === 'admin' || role === 'manager') {
      const [pendingResult] = await pool.query(
        'SELECT COUNT(*) as count FROM approvals WHERE status = ?',
        ['pending']
      );
      pendingApprovals = pendingResult[0].count;
    }

    // 获取平均绩效评分
    const [perfResult] = await pool.query(
      'SELECT AVG(total_score) as avg_score FROM performance_reviews WHERE start_date >= DATE_SUB(NOW(), INTERVAL 1 YEAR)'
    );
    const avgPerformance = perfResult[0].avg_score ? parseFloat(perfResult[0].avg_score).toFixed(1) : 0;

    // 获取平均月薪
    const [salaryResult] = await pool.query(
      'SELECT AVG(base_salary + allowance + performance_bonus - deduction) as avg_salary FROM salary_records WHERE period = ?',
      [`${currentYear}-${String(currentMonth).padStart(2, '0')}`]
    );
    const avgSalary = salaryResult[0].avg_salary ? Math.round(salaryResult[0].avg_salary) : 0;

    // 获取本月薪酬总额
    const [totalSalaryResult] = await pool.query(
      'SELECT SUM(base_salary + allowance + performance_bonus - deduction) as total_salary FROM salary_records WHERE period = ?',
      [`${currentYear}-${String(currentMonth).padStart(2, '0')}`]
    );
    const totalSalary = totalSalaryResult[0].total_salary ? Math.round(totalSalaryResult[0].total_salary) : 0;

    // 获取调薪申请数量
    const [adjustResult] = await pool.query(
      'SELECT COUNT(*) as count FROM approvals WHERE approval_type = ?',
      ['salary']
    );
    const adjustCount = adjustResult[0].count;

    // 获取待发放薪酬数量
    const [pendingSalaryResult] = await pool.query(
      'SELECT COUNT(*) as count FROM salary_records WHERE period = ? AND status = ?',
      [`${currentYear}-${String(currentMonth).padStart(2, '0')}`, 'pending']
    );
    const pendingSalaryCount = pendingSalaryResult[0].count;

    // 计算员工增长率（与上月对比）
    const [lastMonthEmployees] = await pool.query(
      'SELECT COUNT(*) as total FROM employees WHERE status = ? AND hire_date <= LAST_DAY(NOW() - INTERVAL 1 MONTH)',
      ['active']
    );
    const lastMonthTotal = lastMonthEmployees[0].total;
    const employeeGrowth = lastMonthTotal > 0
      ? (((totalEmployees - lastMonthTotal) / lastMonthTotal) * 100).toFixed(1)
      : 0;

    res.json({
      success: true,
      data: {
        totalEmployees,
        employeeGrowth: parseFloat(employeeGrowth),
        attendanceRate: parseFloat(attendanceRate),
        attendanceRateTrend: parseFloat(attendanceRateTrend),
        lateCount: attendanceThisMonth[0].late_days || 0,
        absentCount: attendanceThisMonth[0].absent_days || 0,
        avgWorkHours: attendanceThisMonth[0].avg_hours ? parseFloat(attendanceThisMonth[0].avg_hours).toFixed(1) : 0,
        pendingApprovals,
        avgPerformance: parseFloat(avgPerformance),
        avgSalary,
        totalSalary,
        adjustCount,
        pendingSalaryCount
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: '获取统计数据失败', error: error.message });
  }
};
