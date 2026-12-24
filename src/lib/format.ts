const integerFormatter = new Intl.NumberFormat("en-US");
const decimalFormatter = new Intl.NumberFormat("en-US", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** Formats a whole number using Western digits for both English and Arabic locales. */
export function formatInteger(value: number): string {
  return integerFormatter.format(value);
}

/** Formats a currency amount with two decimals using Western digits for both locales. */
export function formatDecimal(value: number): string {
  return decimalFormatter.format(value);
}
