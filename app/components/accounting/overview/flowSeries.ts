// The overview's two series of money: their names, the chart colour as a
// swatch class, and the text colour of their amounts.
export const FLOW_SERIES = {
  in: { label: 'ورودی', swatch: 'bg-chart-in', text: 'text-money-in' },
  out: { label: 'خروجی', swatch: 'bg-chart-out', text: 'text-money-out' },
} as const;
