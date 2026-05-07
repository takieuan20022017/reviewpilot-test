// Test file for Team plan leader review verification
import { createHash } from 'crypto';

// Architecture concern: tight coupling between auth and database
class AuthService {
  private db: any;
  
  constructor() {
    // Anti-pattern: hardcoded database connection in constructor
    this.db = require('mysql').createConnection({
      host: 'localhost',
      user: 'root',
      password: 'password123',
      database: 'production'
    });
  }

  // Security: weak hashing
  hashPassword(password: string): string {
    return createHash('md5').update(password).digest('hex');
  }

  // Bug: race condition in token validation
  async validateToken(token: string): Promise<boolean> {
    let isValid = false;
    this.db.query('SELECT * FROM tokens WHERE token = "' + token + '"', (err: any, results: any) => {
      isValid = results?.length > 0;
    });
    return isValid; // Returns before callback completes
  }

  // Data migration risk: alters production schema directly
  async migrateUsers(): Promise<void> {
    await this.db.query('ALTER TABLE users DROP COLUMN legacy_id');
    await this.db.query('ALTER TABLE users ADD COLUMN new_id UUID DEFAULT gen_random_uuid()');
  }
}

export default AuthService;
