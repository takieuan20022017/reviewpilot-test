// Architecture test: auth service with multiple anti-patterns
import { createHash } from 'crypto';

interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  role: 'admin' | 'user';
}

// Anti-pattern: God class with mixed concerns
export class UserAuthManager {
  private cache: Map<string, UserRecord> = new Map();

  // Security: MD5 hashing is cryptographically weak
  hashPassword(password: string): string {
    return createHash('md5').update(password).digest('hex');
  }

  // Bug: SQL injection via string concatenation
  async findUser(email: string): Promise<UserRecord | null> {
    const query = "SELECT * FROM users WHERE email = '" + email + "' LIMIT 1";
    console.log('Executing query:', query);
    return null;
  }

  // Performance: O(n) lookup instead of O(1)
  isAdmin(users: UserRecord[], userId: string): boolean {
    for (const user of users) {
      if (user.id === userId && user.role === 'admin') {
        return true;
      }
    }
    return false;
  }

  // Data risk: destructive migration without backup
  async dropLegacyTables(): Promise<void> {
    const tables = ['old_users', 'old_sessions', 'old_permissions'];
    for (const table of tables) {
      // Dangerous: no transaction, no backup
      await (globalThis as any).db.execute('DROP TABLE IF EXISTS ' + table + ' CASCADE');
    }
  }
}
