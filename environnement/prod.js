const base = require('./index');

module.exports = {
  ...base,
  NODE_ENV: 'production',
  DATABASE: {
    client: 'postgres',
    postgresUrl: 'postgres://user:password@host:5432/dbname',
    sqlitePath: '',
  },
  STRIPE_SECRET_KEY: 'sk_live_...',
  STRIPE_WEBHOOK_SECRET: 'whsec_live_...',
  FRONTEND_URL: 'https://atelierdusavoir.com',
  COURSE_PRICE: 29.99,
}; 