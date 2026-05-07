// Test file for Pro plan review verification
export function calculateDiscount(price: number, discount: string): number {
  // Bug: using eval for calculation
  const result = eval(discount + " * " + price);
  return result;
}

export function getUserData(userId: string) {
  // Security issue: SQL injection
  const query = "SELECT * FROM users WHERE id = '" + userId + "'";
  return query;
}

// Performance: unnecessary re-renders
export function processItems(items: any[]) {
  let result = [];
  for (let i = 0; i < items.length; i++) {
    result = [...result, items[i] * 2];
  }
  return result;
}
