export type PipelineMode = 'ELT' | 'ETL';
export type Stage = 'EXTRACT' | 'LOAD' | 'TRANSFORM' | 'SERVE';
type RawOrder = { id: string; city: string; amount: string };
type Order = Omit<RawOrder, 'amount'> & { amount: number };

export function pipelineStages(mode: PipelineMode): Stage[] {
  return mode === 'ELT'
    ? ['EXTRACT', 'LOAD', 'TRANSFORM', 'SERVE']
    : ['EXTRACT', 'TRANSFORM', 'LOAD', 'SERVE'];
}

export function prepareOrders(rows: readonly RawOrder[]) {
  const orders: Order[] = [];
  const seen = new Set<string>();
  let duplicates = 0;
  let rejected = 0;
  for (const row of rows) {
    const amount = Number(row.amount);
    if (!row.amount.trim() || !Number.isFinite(amount) || amount < 0) {
      rejected++;
    } else if (seen.has(row.id)) {
      duplicates++;
    } else {
      seen.add(row.id);
      orders.push({ ...row, amount });
    }
  }
  return { orders, duplicates, rejected };
}

export function summarizeOrders(orders: readonly Order[]) {
  const groups = new Map<string, { city: string; orders: number; amount: number }>();
  for (const order of orders) {
    const group = groups.get(order.city) ?? { city: order.city, orders: 0, amount: 0 };
    group.orders++;
    group.amount += order.amount;
    groups.set(order.city, group);
  }
  return [...groups.values()];
}
