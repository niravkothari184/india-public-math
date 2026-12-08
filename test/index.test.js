import test from 'node:test';
import assert from 'node:assert/strict';
import { incomeTax, bhTax, computeTaxShock, cigarettes, aqiBand } from '../src/index.js';

test('new regime: ₹12.75 lakh salary pays nothing (rebate after standard deduction)', () => assert.equal(incomeTax(1275000).total, 0));
test('new regime: ₹20 lakh pays ₹1,92,400 with cess', () => assert.equal(incomeTax(2000000).total, 192400));
test('new regime: marginal relief just above ₹12 lakh taxable', () => assert.equal(incomeTax(1285000).tax, 10000));
test('old regime: ₹10 lakh with ₹1.5 lakh deductions', () => assert.equal(incomeTax(1000000, 'old', 150000).total, 75400)); // taxable ₹8 lakh: 12,500 + 60,000, plus 4% cess
test('surcharge above ₹50 lakh with marginal relief', () => { const a = incomeTax(5075000), b = incomeTax(5076000); assert.ok(b.total - a.total < 2000); });
test('BH tax: ₹15 lakh petrol car, 10%', () => assert.deepEqual(bhTax(1500000, 'P'), { rate: 10, tax: 25000 }));
test('BH tax: diesel +2, electric −2', () => { assert.equal(bhTax(900000, 'D').rate, 10); assert.equal(bhTax(2500000, 'E').rate, 10); });
test('tax shock adds up', () => { const s = computeTaxShock({ exShowroom: 1499900, base: 1071357, roadTax: 183588, insurance: 60000, tcs: 15000, rto: 3000, fuel: 'P' }, 30);
  assert.equal(s.total, 1499900 + 183588 + 60000 + 15000 + 3000); assert.equal(s.govt, 1499900 - 1071357 + 183588); assert.ok(s.preTaxEarnings > s.total); });
test('cigarettes: 22 µg/m³ is one; 110 is five', () => { assert.equal(cigarettes(22), 1); assert.equal(cigarettes(110), 5); assert.equal(cigarettes(null), null); });
test('AQI bands', () => { assert.equal(aqiBand(50), 'Good'); assert.equal(aqiBand(301), 'Very poor'); assert.equal(aqiBand(450), 'Severe'); });
