require('dotenv').config();
const app  = require('./app');
const pool = require('./config/db');

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    // Verify database connectivity
    const connection = await pool.getConnection();
    console.log('✅  MySQL connected successfully');
    connection.release();

    app.listen(PORT, () => {
      console.log(`🚀  Server running on http://localhost:${PORT}`);
      console.log(`📄  API Docs available at http://localhost:${PORT}/api-docs`);
    });
  } catch (error) {
    console.error('❌  Failed to start server:', error.message);
    process.exit(1);
  }
})();
