# india-public-math

Small, dependency-free JavaScript calculators for Indian public data. Each one follows a published rule, and the rule and its source are written above the function. MIT licence, TypeScript types included.

| Function | What it does | Rule | Live demo |
|---|---|---|---|
| `incomeTax(gross, regime, deductions)` | Income tax for a salaried resident under 60, FY 2026-27, new or old regime, with rebate, surcharge, marginal relief and 4% cess | Income-tax slabs for FY 2026-27 | [My tax receipt](https://www.india-monitor.com/tax-receipt) |
| `bhTax(invoiceExGst, fuel)` | Two years of BH-series (Bharat) motor-vehicle tax | MoRTH G.S.R. 594(E), 26 Aug 2021 | [Car pages](https://www.india-monitor.com/cars) |
| `computeTaxShock(car, slab, bh)` | How much of a car's on-road price is tax, and what you had to earn before income tax to pay it | GST + state road tax (or BH) | [Car pages](https://www.india-monitor.com/cars) |
| `cigarettes(pm25)` | PM2.5 expressed as cigarettes a day | Berkeley Earth: 22 µg/m³ for a day ≈ 1 cigarette | [Air in cigarettes](https://www.india-monitor.com/aqi#cigarettes) |
| `aqiBand(v)` | India's National AQI category | CPCB National AQI | [AQI by city](https://www.india-monitor.com/aqi) |

```js
import { incomeTax, bhTax, cigarettes } from 'india-public-math';
incomeTax(2000000).total;   // 192400
bhTax(1500000, 'P');        // { rate: 10, tax: 25000 }
cigarettes(110);            // 5
```

Run the tests: `npm test` (Node 18+).

These are calculators, not advice. Tax rules change each Budget; check the official notification before relying on a figure.

Built by [India Monitor](https://www.india-monitor.com), India's live data screen.
