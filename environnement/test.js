const base = require('./index');

module.exports = {
  ...base,
  NODE_ENV: 'test',
  DATABASE: {
    client: 'sqlite',
    sqlitePath: '../backend/db/test.sqlite3',
    postgresUrl: '',
  },
  STRIPE_SECRET_KEY: 'sk_test_...',
  STRIPE_WEBHOOK_SECRET: 'whsec_...test',
  FRONTEND_URL: 'http://localhost:5173',
  COURSE_PRICE: 0.99,
}; 