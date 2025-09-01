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
};
