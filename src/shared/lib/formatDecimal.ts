/** Da formato numérico con coma decimal institucional. */
export function formatDecimal(value: number, decimals = 2): string {
  return value.toFixed(decimals).replace('.', ',');
}
