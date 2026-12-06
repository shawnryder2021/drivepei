export type OwnershipBudget = { payment: number; insurance: number; maintenance: number; parking: number; annualTires: number; annualKm: number; consumption: number; unitPrice: number };
export function ownershipCost(input: OwnershipBudget) {
  if (Object.values(input).some(value => !Number.isFinite(value) || value < 0)) return null;
  const annualEnergy = input.annualKm / 100 * input.consumption * input.unitPrice;
  const annual = 12 * (input.payment + input.insurance + input.maintenance + input.parking) + input.annualTires + annualEnergy;
  if (!Number.isFinite(annual)) return null;
  return { annualEnergy, annual, monthly: annual / 12 };
}
