'use client';
import { useState } from 'react';
import { ownershipCost, type OwnershipBudget } from '@/lib/ownership-cost';

const fields: { key: keyof OwnershipBudget; label: string; unit: string }[] = [
  { key: 'payment', label: 'Loan payment', unit: 'CAD / month; enter 0 if none' },
  { key: 'insurance', label: 'Insurance quote', unit: 'CAD / month' },
  { key: 'maintenance', label: 'Maintenance and repair reserve', unit: 'CAD / month' },
  { key: 'parking', label: 'Parking', unit: 'CAD / month; enter 0 if none' },
  { key: 'annualTires', label: 'Tires, changeovers and storage allowance', unit: 'CAD / year' },
  { key: 'annualKm', label: 'Driving distance', unit: 'km / year' },
];
function Scenario({ number }: { number: number }) {
  const [name, setName] = useState(`Vehicle ${number}`);
  const [electric, setElectric] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const complete = [...fields.map(f => f.key), 'consumption', 'unitPrice'].every(key => values[key]?.trim() !== '' && values[key] !== undefined);
  const result = complete ? ownershipCost(Object.fromEntries(Object.entries(values).map(([key, value]) => [key, Number(value)])) as OwnershipBudget) : null;
  const dollar = (value: number) => value.toLocaleString('en-CA', { style: 'currency', currency: 'CAD', maximumFractionDigits: 2 });
  const input = (key: string, label: string, unit: string) => <label key={key} htmlFor={`budget-${number}-${key}`}>{label}<small>{unit}</small><input id={`budget-${number}-${key}`} type="number" min="0" step="any" inputMode="decimal" value={values[key] || ''} onChange={event => setValues({ ...values, [key]: event.target.value })} /></label>;
  return <section className="budget-scenario"><h2>Vehicle {number}</h2><label htmlFor={`budget-name-${number}`}>Shortlist name<input id={`budget-name-${number}`} value={name} maxLength={80} onChange={event => setName(event.target.value)} /></label><label htmlFor={`budget-fuel-${number}`}>Energy type<select id={`budget-fuel-${number}`} value={electric ? 'electric' : 'fuel'} onChange={event => { setElectric(event.target.value === 'electric'); setValues({ ...values, consumption: '', unitPrice: '' }); }}><option value="fuel">Gasoline or diesel</option><option value="electric">Battery electric</option></select></label>
    {fields.map(field => input(field.key, field.label, field.unit))}
    {input('consumption', 'Estimated consumption', electric ? 'kWh / 100 km' : 'litres / 100 km')}
    {input('unitPrice', electric ? 'Electricity price assumption' : 'Fuel price assumption', electric ? 'CAD / kWh; use a blended rate if needed' : 'CAD / litre')}
    <div className="budget-result" aria-live="polite" aria-atomic="true"><h3>{name || `Vehicle ${number}`}</h3>{result ? <><strong>{dollar(result.monthly)} / month</strong><p>{dollar(result.annual)} / year for the costs entered.</p><p>Energy component: {dollar(result.annualEnergy)} / year.</p></> : <p>Enter all eight amounts, including zeros where appropriate, to see your estimate.</p>}</div>
    <button type="button" className="compare-remove" onClick={() => setValues({})}>Clear this estimate</button>
  </section>;
}
export function OwnershipCalculator() { return <div className="budget-grid"><Scenario number={1} /><Scenario number={2} /></div>; }
