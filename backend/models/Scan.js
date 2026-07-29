const mongoose = require('mongoose');

const scanSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  target: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Website', 'Network', 'APK', 'Image', 'Video', 'File', 'Dark Web'],
    required: true
  },
  status: {
    type: String,
    default: 'Completed'
  },
  riskLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    required: true
  },
  score: {
    type: Number,
    required: true
  },
  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, { timestamps: true });

module.exports = mongoose.model('Scan', scanSchema);
