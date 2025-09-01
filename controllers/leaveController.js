const Leave = require('../models/leave');

exports.getLeaves = async (req, res) => {
  try {
    const userId = req.query.userId || 'demo-user';
    const leaves = await Leave.find({ userId }).sort({ from: -1 });
    // Calculate balances
    const balances = { casual: 0, sick: 0, annual: 0, unpaid: 0 };
    leaves.forEach(l => {
      if (l.status === 'Approved') {
        if (l.type === 'Casual Leave') balances.casual += l.days;
        if (l.type === 'Sick Leave') balances.sick += l.days;
        if (l.type === 'Annual Leave') balances.annual += l.days;
        if (l.type === 'Unpaid Leave') balances.unpaid += l.days;
      }
    });
    res.json({
      leaveBalances: {
        casual: { used: balances.casual, balance: 12 - balances.casual, total: 12 },
        sick: { used: balances.sick, balance: 10 - balances.sick, total: 10 },
        annual: { used: balances.annual, balance: 15 - balances.annual, total: 15 },
        unpaid: { used: balances.unpaid, balance: 0, total: 0 }
      },
      leaveRequests: leaves.map(l => ({
        type: l.type,
        from: l.from.toISOString().slice(0,10),
        to: l.to.toISOString().slice(0,10),
        days: l.days,
        reason: l.reason,
        status: l.status
      }))
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch leaves' });
  }
};

exports.requestLeave = async (req, res) => {
  try {
    const userId = req.body.userId || 'demo-user';
    const { type, from, to, days, reason } = req.body;
    const leave = new Leave({ userId, type, from, to, days, reason });
    await leave.save();
    res.json({ success: true, request: leave });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Request failed' });
  }
};
