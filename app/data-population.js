// Population and demography figures for Valdoria.
// Every series carries its own source note and reference year so each figure can be cited.

export const populationSeries = {
  label: 'Resident population (millions)',
  source: 'Valdoria Statistical Office, Population Register',
  note: 'Annual mid-year estimate of residents ordinarily living in Valdoria.',
  unit: 'm',
  years: [2004, 2006, 2008, 2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024],
  values: [8.92, 9.18, 9.47, 9.71, 9.9, 10.04, 10.18, 10.31, 10.39, 10.42, 10.47],
};

export const ageGroups = {
  label: 'Population by age band, 2024',
  source: 'Valdoria Statistical Office, Census 2024',
  note: 'Share of the resident population in each five-year band, grouped.',
  year: 2024,
  unit: '%',
  bands: [
    { name: '0–14', share: 15.8 },
    { name: '15–29', share: 18.4 },
    { name: '30–44', share: 20.1 },
    { name: '45–59', share: 19.6 },
    { name: '60–74', share: 16.3 },
    { name: '75+', share: 9.8 },
  ],
};

export const regions = {
  label: 'Population by region, 2024',
  source: 'Valdoria Statistical Office, Regional Statistics 2024',
  note: 'Resident population and population density for the six first-level regions.',
  year: 2024,
  rows: [
    { name: 'Marlowe (capital)', people: 1_940_000, density: 1240, change: 0.6 },
    { name: 'Northvale', people: 1_610_000, density: 96, change: 0.1 },
    { name: 'Eastmere', people: 2_280_000, density: 148, change: -0.2 },
    { name: 'Sable Coast', people: 1_760_000, density: 210, change: 0.4 },
    { name: 'Highland Reach', people: 1_120_000, density: 31, change: -0.5 },
    { name: 'Southdown', people: 1_760_000, density: 132, change: 0.0 },
  ],
};

export const vitalRates = {
  label: 'Vital rates',
  source: 'Valdoria Statistical Office, Vital Statistics 2024',
  note: 'Crude birth and death rates, and natural increase, per 1,000 residents.',
  year: 2024,
  birthsPer1000: 9.6,
  deathsPer1000: 9.1,
  naturalIncreasePer1000: 0.5,
  lifeExpectancy: { total: 81.9, male: 79.6, female: 84.1 },
  lifeSeries: {
    label: 'Life expectancy at birth (years)',
    unit: 'yrs',
    years: [2004, 2009, 2014, 2019, 2024],
    total: [78.4, 79.3, 80.6, 81.4, 81.9],
    male: [76.0, 76.8, 78.1, 79.0, 79.6],
    female: [80.6, 81.5, 82.8, 83.6, 84.1],
  },
};

export const migration = {
  label: 'Net migration',
  source: 'Valdoria Statistical Office, Migration Statistics 2024',
  note: 'Net international migration, thousands of persons per year.',
  year: 2024,
  unit: 'k',
  years: [2016, 2018, 2020, 2022, 2024],
  net: [31.2, 38.5, 12.4, 22.8, 29.6],
};