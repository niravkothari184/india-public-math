export interface IncomeTax { taxable: number; tax: number; surcharge: number; cess: number; total: number }
export function incomeTax(gross: number, regime?: 'new' | 'old', deductions?: number): IncomeTax;
export type Fuel = 'P' | 'D' | 'E';
export function bhTax(invoiceExGst: number, fuel?: Fuel): { rate: number; tax: number };
export interface CarPrice { exShowroom: number; base: number; roadTax: number; insurance: number; tcs: number; rto: number; fuel?: Fuel }
export interface TaxShock { total: number; gst: number; road: number; govt: number; maker: number; govtShare: number; bhRate: number; bhTax: number; bhSaving: number; preTaxEarnings: number; incomeTax: number; burden: number }
export function computeTaxShock(x: CarPrice, slab?: number, bh?: boolean): TaxShock;
export function cigarettes(pm25: number | null | undefined): number | null;
export type AqiBand = 'Good' | 'Satisfactory' | 'Moderate' | 'Poor' | 'Very poor' | 'Severe';
export function aqiBand(v: number | null | undefined): AqiBand | null;
