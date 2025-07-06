const base = require('./index');

module.exports = {
  ...base,
  NODE_ENV: 'development',
  DATABASE: {
    client: 'sqlite',
    sqlitePath: '../backend/db/developpement.sqlite3',
    postgresUrl: '',
  },
  STRIPE_SECRET_KEY: 'sk_test_...',
  STRIPE_WEBHOOK_SECRET: 'whsec_...',
  FRONTEND_URL: 'http://localhost:5173',
  COURSE_PRICE: 19.99,
}; 