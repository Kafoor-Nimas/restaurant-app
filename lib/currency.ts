export const CURRENCY_SYMBOL = "$";
export const DELIVERY_FEE = 3.0;

export function formatCurrency(amount: number): string {
  return `${CURRENCY_SYMBOL}${Number(amount).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}
