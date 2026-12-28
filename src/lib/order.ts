// Fictional orders. A model can suggest an order, but only the reviewer can post a credit.
export const orders = [
  { id: 423, due: 75 },
  { id: 428, due: 50 },
];
export const credit = 25;
export type Decision = 'pending' | 'approved' | 'rejected';

export function review(digit: number | null, decision: Decision) {
  const order = orders.find(({ id }) => digit !== null && id % 10 === digit);
  const approved = !!order && decision === 'approved';
  return {
    order,
    approved,
    balance: order ? order.due - (approved ? credit : 0) : null,
  };
}
