const express = require('express');
const axios = require('axios');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @route POST /api/ai/analyze
router.post('/analyze', protect, async (req, res) => {
  try {
    const { target, type, content } = req.body;
    
    // Call the Python AI Microservice (assumes running on port 8000)
    const pythonAiUrl = 'http://localhost:8000/api/analyze';
    
    const response = await axios.post(pythonAiUrl, {
      target,
      type,
      content
    });

    res.json(response.data);
  } catch (error) {
    console.error('AI Service Error:', error.message);
    res.status(503).json({ message: 'AI Analysis Service is currently unavailable.' });
  }
});

module.exports = router;
