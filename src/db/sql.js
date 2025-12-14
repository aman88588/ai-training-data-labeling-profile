const { Pool } = require("pg");

const pool = new Pool({
  connectionString: process.env.SQL_DB_URL
});

module.exports = pool;
