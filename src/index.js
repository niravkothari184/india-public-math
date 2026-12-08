// india-public-math: small, dependency-free calculators for Indian public data.
// Each function follows a published rule; the rule and its source are named above it. MIT licence.

/**
 * Income tax for a salaried resident under 60, FY 2026-27 (assessment year 2027-28).
 * New regime: standard deduction ₹75,000; slabs 0 / 5 / 10 / 15 / 20 / 25 / 30% at ₹4, 8, 12, 16, 20 and 24 lakh;
 * rebate up to ₹60,000 when taxable income is ₹12 lakh or less, with marginal relief just above it.
 * Old regime: standard deduction ₹50,000 plus your deductions; slabs 0 / 5 / 20 / 30% at ₹2.5, 5 and 10 lakh; rebate ₹12,500 up to ₹5 lakh.
 * Surcharge 10 / 15 / 25% above ₹50 lakh, ₹1 crore, ₹2 crore (old regime also 37% above ₹5 crore), with marginal relief; 4% cess.
 */
export function incomeTax(gross, regime = 'new', deductions = 0) {
  const nw = regime !== 'old', inc = Math.max(0, gross - (nw ? 75000 : 50000) - (nw ? 0 : Math.max(0, deductions || 0)));
  const S = nw ? [[400000, 0], [800000, 0.05], [1200000, 0.10], [1600000, 0.15], [2000000, 0.20], [2400000, 0.25], [Infinity, 0.30]]
    : [[250000, 0], [500000, 0.05], [1000000, 0.20], [Infinity, 0.30]];
  const slab = x => { let t = 0, lo = 0; for (const [hi, r] of S) { if (x > lo) t += (Math.min(x, hi) - lo) * r; lo = hi; } return t; };
  let base = slab(inc); const lim = nw ? 1200000 : 500000;
  if (inc <= lim) base = Math.max(0, base - (nw ? 60000 : 12500));
  else if (nw) base = Math.min(base, inc - lim);
  const SC = nw ? [[5e6, 0.10], [1e7, 0.15], [2e7, 0.25]] : [[5e6, 0.10], [1e7, 0.15], [2e7, 0.25], [5e7, 0.37]];
  let sc = 0;
  for (let j = SC.length - 1; j >= 0; j--) if (inc > SC[j][0]) {
    sc = base * SC[j][1];
    const at = slab(SC[j][0]) * (j ? 1 + SC[j - 1][1] : 1);
    sc = Math.min(sc, Math.max(0, at + (inc - SC[j][0]) - base));
    break;
  }
  const cess = (base + sc) * 0.04;
  return { taxable: inc, tax: base, surcharge: sc, cess, total: Math.round(base + sc + cess) };
}

/**
 * BH-series (Bharat) registration: two years of motor-vehicle tax.
 * MoRTH notification G.S.R. 594(E), 26 August 2021. Rate on the invoice price before GST: 8% up to ₹10 lakh,
 * 10% from ₹10–20 lakh, 12% above; diesel +2 points, electric −2 points. Two years = invoice × rate × 1.25 / 15 × 2.
 * fuel: 'P' petrol/CNG, 'D' diesel, 'E' electric.
 */
export function bhTax(invoiceExGst, fuel = 'P') {
  let r = invoiceExGst <= 1000000 ? 0.08 : invoiceExGst <= 2000000 ? 0.10 : 0.12;
  if (fuel === 'D') r += 0.02;
  if (fuel === 'E') r -= 0.02;
  return { rate: Math.round(r * 100), tax: Math.round(invoiceExGst * r * 1.25 / 15 * 2) };
}

/**
 * Where a car's on-road price goes, and what you had to earn before income tax to pay it.
 * x: { exShowroom, base (price before GST), roadTax (state, incl. cess), insurance, tcs, rto, fuel }
 * slab: your income-tax slab in % (0, 20, 30...); the 4% cess is added. bh: use BH-series tax instead of the state's road tax.
 * TCS is left out of "government": it is credited against your income tax.
 */
export function computeTaxShock(x, slab = 0, bh = false) {
  const gst = x.exShowroom - x.base, b = bhTax(x.base, x.fuel), road = bh ? b.tax : x.roadTax;
  const total = x.exShowroom + road + x.insurance + x.tcs + x.rto, govt = gst + road;
  const it = slab > 0 ? slab * 1.04 / 100 : 0, preTax = it ? Math.round(total / (1 - it)) : total;
  return { total, gst, road, govt, maker: total - govt - x.tcs, govtShare: govt / total * 100, bhRate: b.rate, bhTax: b.tax,
    bhSaving: Math.max(0, x.roadTax - b.tax), preTaxEarnings: preTax, incomeTax: preTax - total, burden: (preTax - total + govt) / preTax * 100 };
}

/**
 * Air pollution in cigarettes: Berkeley Earth's rule of thumb that breathing 22 µg/m³ of PM2.5 for a day
 * is about as harmful as smoking one cigarette. A comparison to make numbers feel real, not a medical measure.
 */
export const cigarettes = pm25 => pm25 == null || !(pm25 >= 0) ? null : Math.round(pm25 / 22 * 10) / 10;

/** India's National AQI band for a value (CPCB): Good 0–50 … Severe 401–500. */
export const aqiBand = v => v == null ? null : v <= 50 ? 'Good' : v <= 100 ? 'Satisfactory' : v <= 200 ? 'Moderate' : v <= 300 ? 'Poor' : v <= 400 ? 'Very poor' : 'Severe';
