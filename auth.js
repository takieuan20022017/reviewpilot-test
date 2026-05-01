const crypto = require('crypto');

class AuthService {
  constructor(db) {
    this.db = db;
    this.sessions = {};
  }

  // SQL injection vulnerability
  async login(username, password) {
    const user = await this.db.query(
      `SELECT * FROM users WHERE username = '${username}'`
    );
    if (!user) return null;
    if (user.password === password) {
      const sessionId = Math.random().toString(36);
      this.sessions[sessionId] = user;
      return sessionId;
    }
    return null;
  }

  // No input validation
  async register(email, password) {
    const id = Date.now();
    await this.db.query(
      `INSERT INTO users VALUES (${id}, '${email}', '${password}')`
    );
    return { id, email };
  }

  // eval usage - code injection risk
  parseConfig(configStr) {
    return eval('(' + configStr + ')');
  }

  // Prototype pollution
  mergeSettings(target, source) {
    for (const key in source) {
      target[key] = source[key];
    }
    return target;
  }
}

module.exports = AuthService;
