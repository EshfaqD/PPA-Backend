<<<<<<< Updated upstream
exports.getLeaves = (req, res) => {
  res.json({
    leaveBalances: {
      casual: { used: 4, balance: 8, total: 12 },
      sick: { used: 2, balance: 8, total: 10 },
      annual: { used: 5, balance: 10, total: 15 },
      unpaid: { used: 0, balance: 0, total: 0 }
    },
    leaveRequests: [
      { type: 'Casual Leave', from: '2023-03-15', to: '2023-03-16', days: 2, reason: 'Family event', status: 'Approved' },
      { type: 'Sick Leave', from: '2023-04-10', to: '2023-04-10', days: 1, reason: 'Not feeling well', status: 'Approved' },
      { type: 'Annual Leave', from: '2023-05-20', to: '2023-05-24', days: 5, reason: 'Vacation', status: 'Pending' },
      { type: 'Casual Leave', from: '2023-06-05', to: '2023-06-05', days: 1, reason: 'Personal work', status: 'Rejected' }
    ]
  });
};

exports.requestLeave = (req, res) => {
  // Simulate leave request
  res.json({ success: true, request: req.body });
=======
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
        _id: l._id,
        type: l.type,
        from: l.from.toISOString().slice(0,10),
        to: l.to.toISOString().slice(0,10),
        days: l.days,
        reason: l.reason,
        status: l.status,
        createdAt: l.createdAt,
        updatedAt: l.updatedAt
      }))
    });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch leaves' });
  }
};

exports.requestLeave = async (req, res) => {
  try {
    console.log('Received leave request:', req.body);
    const userId = req.body.userId || 'demo-user';
    const { type, from, to, days, reason } = req.body;
    console.log('Creating leave with:', { userId, type, from, to, days, reason });
    
    const leave = new Leave({ userId, type, from, to, days, reason });
    const savedLeave = await leave.save();
    console.log('Leave saved successfully:', savedLeave);
    
    res.json({ success: true, request: savedLeave });
  } catch (err) {
    console.error('Error saving leave:', err);
    res.status(500).json({ success: false, error: 'Request failed', details: err.message });
  }
};

exports.updateLeave = async (req, res) => {
  try {
    const leaveId = req.params.id;
    const { type, from, to, days, reason } = req.body;
    
    console.log('Updating leave:', leaveId, req.body);
    
    // Only allow updating pending leaves
    const existingLeave = await Leave.findById(leaveId);
    if (!existingLeave) {
      return res.status(404).json({ success: false, error: 'Leave request not found' });
    }
    
    if (existingLeave.status !== 'Pending') {
      return res.status(400).json({ success: false, error: 'Cannot update non-pending leave requests' });
    }
    
    const updatedLeave = await Leave.findByIdAndUpdate(
      leaveId,
      { type, from, to, days, reason },
      { new: true }
    );
    
    console.log('Leave updated successfully:', updatedLeave);
    res.json({ success: true, request: updatedLeave });
  } catch (err) {
    console.error('Error updating leave:', err);
    res.status(500).json({ success: false, error: 'Update failed', details: err.message });
  }
};

exports.deleteLeave = async (req, res) => {
  try {
    const leaveId = req.params.id;
    
    console.log('Deleting leave:', leaveId);
    
    // Only allow deleting pending leaves
    const existingLeave = await Leave.findById(leaveId);
    if (!existingLeave) {
      return res.status(404).json({ success: false, error: 'Leave request not found' });
    }
    
    if (existingLeave.status !== 'Pending') {
      return res.status(400).json({ success: false, error: 'Cannot delete non-pending leave requests' });
    }
    
    await Leave.findByIdAndDelete(leaveId);
    
    console.log('Leave deleted successfully:', leaveId);
    res.json({ success: true, message: 'Leave request cancelled successfully' });
  } catch (err) {
    console.error('Error deleting leave:', err);
    res.status(500).json({ success: false, error: 'Delete failed', details: err.message });
  }
>>>>>>> Stashed changes
};
