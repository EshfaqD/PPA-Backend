const Attendance = require('../models/attendance');

exports.getAttendance = async (req, res) => {
  try {
    // For demo, use a static userId. Replace with real user auth in production.
    const userId = req.query.userId || 'demo-user';
    const records = await Attendance.find({ userId }).sort({ checkIn: -1 }).limit(7);
    const recentActivity = records.map(r => ({
      date: r.checkIn ? r.checkIn.toISOString().slice(0,10) : '',
      checkIn: r.checkIn ? r.checkIn.toLocaleTimeString() : '',
      checkOut: r.checkOut ? r.checkOut.toLocaleTimeString() : '',
      workHours: r.checkIn && r.checkOut ? `${Math.floor((r.checkOut - r.checkIn)/3600000)}h ${Math.floor(((r.checkOut - r.checkIn)%3600000)/60000)}m` : '',
      location: r.location || '',
      status: r.status
    }));
    // Weekly hours calculation
    const weeklyHours = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(day => {
      const rec = records.find(r => r.checkIn && new Date(r.checkIn).toLocaleDateString('en-US',{weekday:'short'}) === day);
      return { day, hours: rec && rec.checkIn && rec.checkOut ? Math.round((rec.checkOut-rec.checkIn)/3600000*10)/10 : 0 };
    });
    res.json({ recentActivity, weeklyHours });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
};

exports.checkIn = async (req, res) => {
  try {
    const userId = req.body.userId || 'demo-user';
    const location = req.body.location || 'Office';
    const attendance = new Attendance({ userId, checkIn: new Date(), location });
    await attendance.save();
    res.json({ success: true, time: attendance.checkIn.toLocaleTimeString() });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Check-in failed' });
  }
};

exports.checkOut = async (req, res) => {
  try {
    const userId = req.body.userId || 'demo-user';
    // Find latest check-in without checkOut
    const attendance = await Attendance.findOne({ userId, checkOut: null }).sort({ checkIn: -1 });
    if (!attendance) return res.status(400).json({ success: false, error: 'No active check-in' });
    attendance.checkOut = new Date();
    await attendance.save();
    res.json({ success: true, time: attendance.checkOut.toLocaleTimeString() });
  } catch (err) {
    res.status(500).json({ success: false, error: 'Check-out failed' });
  }
};
