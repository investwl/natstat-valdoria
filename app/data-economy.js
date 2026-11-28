// Economy and labour figures for Valdoria.
// Nominal values are in billions of marks (₼), Valdoria's currency.

export const gdpSeries = {
  label: 'Gross domestic product',
  source: 'Valdoria Statistical Office, National Accounts 2024',
  note: 'Nominal GDP at market prices, billions of marks, and real growth on the year before.',
  unit: '₼bn',
  years: [2016, 2018, 2020, 2022, 2024],
  nominal: [312, 348, 341, 392, 421],
  realGrowth: [2.4, 2.9, -3.8, 4.6, 2.1],
};

export const gdpPerCapita = {
  label: 'GDP per capita',
  source: 'Valdoria Statistical Office, National Accounts 2024',
  note: 'Nominal GDP divided by resident population, in marks.',
  year: 2024,
  value: 40_210,
  ppp: 52_800,
};

export const sectors = {
  label: 'GDP by sector, 2024',
  source: 'Valdoria Statistical Office, National Accounts 2024',
  note: 'Share of gross value added by broad sector.',
  year: 2024,
  unit: '%',
  rows: [
    { name: 'Services', share: 71.4 },
    { name: 'Industry', share: 23.1 },
    { name: 'Agriculture', share: 3.2 },
    { name: 'Construction', share: 2.3 },
  ],
};

export const inflation = {
  label: 'Consumer price inflation',
  source: 'Valdoria Statistical Office, Consumer Prices 2024',
  note: 'Annual change in the all-items consumer price index, percent.',
  unit: '%',
  years: [2020, 2021, 2022, 2023, 2024],
  cpi: [0.9, 2.4, 6.8, 4.1, 2.3],
};

export const labour = {
  label: 'Labour market',
  source: 'Valdoria Statistical Office, Labour Force Survey 2024',
  note: 'Rates for the working-age population, percent.',
  year: 2024,
  employmentRate: 68.4,
  unemploymentRate: 4.2,
  participationRate: 71.4,
  unemploymentSeries: {
    label: 'Unemployment rate (percent)',
    unit: '%',
    years: [2016, 2018, 2020, 2022, 2024],
    values: [6.8, 5.4, 7.9, 5.1, 4.2],
  },
};

export const trade = {
  label: 'International trade',
  source: 'Valdoria Statistical Office, Balance of Payments 2024',
  note: 'Exports and imports of goods and services, billions of marks.',
  year: 2024,
  unit: '₼bn',
  exports: 186.4,
  imports: 171.9,
  balance: 14.5,
};