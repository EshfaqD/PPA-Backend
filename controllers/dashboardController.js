exports.getDashboard = (req, res) => {
  res.json({
    status: 'Checked In',
    statusTime: '09:15 AM',
    leaveBalance: '15 days',
    leaveUsed: '5 days used',
    notifications: '2 new',
    notificationsUpdated: 'Last updated 2h ago',
    payslip: 'September 2023',
    events: [
      { name: 'Team Meeting', time: 'Today, 2:00 PM - 3:00 PM' },
      { name: 'Project Deadline', time: 'Tomorrow, 5:00 PM' },
      { name: 'Company Townhall', time: 'Friday, 10:00 AM - 11:30 AM' }
    ],
    updates: [
      { name: 'New Vacation Policy', time: '2 days ago' },
      { name: 'IT System Maintenance', time: '3 days ago' },
      { name: 'Q4 Goals Announcement', time: '1 week ago' }
    ]
  });
};
