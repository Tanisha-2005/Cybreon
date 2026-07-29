const axios = require('axios');
const jwt = require('jsonwebtoken');

const token = jwt.sign({ id: 'dummy_id', role: 'admin' }, 'super_secret_cybreon_key_123!');

async function run() {
  try {
    const res = await axios.post('http://localhost:5000/api/scan/website', {
      url: 'google.com'
    }, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log("SUCCESS:", res.data);
  } catch (err) {
    console.error("ERROR:", err.response ? err.response.data : err.message);
  }
}

run();
