module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  DATABASE: {
    client: 'sqlite',
    sqlitePath: './db/development.sqlite3',
    postgresUrl: '',
  },
  STRIPE_SECRET_KEY: 'sk_test_...',
  STRIPE_WEBHOOK_SECRET: 'whsec_...',
  FRONTEND_URL: 'http://localhost:5173',
  COURSE_PRICE: 19.99,
  MAX_FREE_COURSES: 3,
}; 