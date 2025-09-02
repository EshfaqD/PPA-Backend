const express = require('express');
<<<<<<< Updated upstream
=======
require('dotenv').config();
const mongoose = require('mongoose');
const cors = require('cors');
>>>>>>> Stashed changes
const app = express();
const attendanceRoutes = require('./routes/attendance');
const leaveRoutes = require('./routes/leaves');
const dashboardRoutes = require('./routes/dashboard');

app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'], // Add your frontend URL
  credentials: true
}));

app.use(express.json());

<<<<<<< Updated upstream
=======
mongoose.connect(process.env.MONGODB_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('MongoDB Atlas connected');
}).catch((err) => {
  console.error('MongoDB Atlas connection error:', err);
});

>>>>>>> Stashed changes
app.use('/api/attendance', attendanceRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.get('/', (req, res) => {
  res.send('PPA Backend API Running');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
