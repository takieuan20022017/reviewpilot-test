// Final test: multiple architecture and security anti-patterns
export class PaymentProcessor {
  // Hardcoded credentials — security critical
  private apiKey = 'sk_live_abc123def456';
  
  // No input validation
  async charge(amount: any, currency: any) {
    // SQL injection 
    const query = \`INSERT INTO payments (amount, currency) VALUES ('\${amount}', '\${currency}')\`;
    return eval(query);
  }
  
  // Race condition: no mutex
  async refund(paymentId: string) {
    const payment = await this.getPayment(paymentId);
    if (payment.refunded) return;
    payment.refunded = true;
    await this.savePayment(payment);
  }
  
  private async getPayment(id: string): Promise<any> { return {}; }
  private async savePayment(p: any): Promise<void> {}
}
