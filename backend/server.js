const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();
const { protect } = require('./middleware/authMiddleware');
const User = require('./models/User');
const Scan = require('./models/Scan');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const scanRoutes = require('./routes/scanRoutes');
const aiRoutes = require('./routes/aiRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/scan', scanRoutes);
app.use('/api/ai', aiRoutes);

app.get('/api/dashboard/stats', protect, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const scansTodayCount = await Scan.countDocuments({ user: req.user.id, createdAt: { $gte: today } });
    const threatsDetected = await Scan.countDocuments({ user: req.user.id, riskLevel: { $in: ['High', 'Critical'] } });
    const malwareBlocked = await Scan.countDocuments({ user: req.user.id, riskLevel: 'Critical' });
    
    res.json({
      scansToday: scansTodayCount,
      threatsDetected,
      malwareBlocked,
      systemIntegrity: 100 - (threatsDetected * 2), // Mock integrity calculation
      breakdown: { webScans: 0, apkAnalysis: 0, networkProbes: 0, forensicAuth: 0 } // Mock breakdown for now
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching stats' });
  }
});

app.get('/api/dashboard/recent', protect, async (req, res) => {
  try {
    const recentScans = await Scan.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(10);
    res.json(recentScans);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching recent scans' });
  }
});

// Setup Admin
const setupAdmin = async () => {
  try {
    const adminUsername = process.env.ADMIN_USERNAME || 'AdminCybreon';
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@cybreon.com';
    const adminExists = await User.findOne({ username: adminUsername });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const adminPassword = process.env.ADMIN_PASSWORD || '@Cybreon0101';
      const hashedPassword = await bcrypt.hash(adminPassword, salt);
      await User.create({
        username: adminUsername,
        email: adminEmail,
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Default Admin Account Created');
    }
  } catch (error) {
    console.error('Error creating admin account:', error.message);
  }
};

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/cybreon')
  .then(() => {
    console.log('MongoDB connected');
    setupAdmin();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
  });
