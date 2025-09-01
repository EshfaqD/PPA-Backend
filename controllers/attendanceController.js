exports.getAttendance = (req, res) => {
  res.json({
    recentActivity: [
      { date: '2023-09-14', checkIn: '09:02:45', checkOut: '17:30:12', workHours: '8h 27m', location: 'Office', status: 'Completed' },
      { date: '2023-09-13', checkIn: '09:15:33', checkOut: '18:05:47', workHours: '8h 50m', location: 'Remote', status: 'Completed' },
      { date: '2023-09-12', checkIn: '09:00:12', checkOut: '17:45:23', workHours: '8h 45m', location: 'Office', status: 'Completed' }
    ],
    weeklyHours: [
      { day: 'Mon', hours: 7.5 },
      { day: 'Tue', hours: 8.2 },
      { day: 'Wed', hours: 7 },
      { day: 'Thu', hours: 8 },
      { day: 'Fri', hours: 7.2 },
      { day: 'Sat', hours: 0 },
      { day: 'Sun', hours: 0 }
    ]
  });
};

exports.checkIn = (req, res) => {
  // Simulate check-in
  res.json({ success: true, time: new Date().toLocaleTimeString() });
};

exports.checkOut = (req, res) => {
  // Simulate check-out
  res.json({ success: true, time: new Date().toLocaleTimeString() });
};
