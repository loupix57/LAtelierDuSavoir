function isValidEmail(email) {
  return /.+@.+\..+/.test(email);
}

function isStrongPassword(password) {
  return typeof password === 'string' && password.length >= 6;
}

module.exports = { isValidEmail, isStrongPassword }; 