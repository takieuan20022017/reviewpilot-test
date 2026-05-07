// Final test for Team plan leader review
export class DataMigrationService {
  // Destructive operation: drops tables without backup
  async migrate(): Promise<void> {
    await this.execute('DROP TABLE users CASCADE');
    await this.execute('DROP TABLE orders CASCADE');
    await this.execute('CREATE TABLE users_v2 (id UUID PRIMARY KEY)');
  }

  // SQL injection via template literal
  async findByEmail(email: string) {
    return this.execute(\`SELECT * FROM users WHERE email = '\${email}'\`);
  }

  // Hardcoded secret
  private readonly connectionString = 'postgres://admin:SuperSecret123@prod-db:5432/main';
  
  private async execute(sql: string): Promise<any> {
    console.log('Running:', sql);
    return null;
  }
}
