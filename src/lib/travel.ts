// Travel fee rule (mock values): first FREE_KM one-way are included, then RATE_PER_KM on the return trip.
export const BASE_TOWN = "Bellville";
export const FREE_KM = 30;
export const RATE_PER_KM = 6.5;

export const TOWNS: { name: string; km: number }[] = [
  { name: "Bellville", km: 0 },
  { name: "Cape Town CBD", km: 22 },
  { name: "Durbanville", km: 10 },
  { name: "Milnerton", km: 18 },
  { name: "Somerset West", km: 35 },
  { name: "Stellenbosch", km: 30 },
  { name: "Paarl", km: 45 },
  { name: "Franschhoek", km: 62 },
  { name: "Hermanus", km: 110 },
  { name: "Langebaan", km: 115 },
  { name: "Worcester", km: 100 },
  { name: "Mossel Bay", km: 380 },
  { name: "George", km: 420 },
];

export function travelFee(oneWayKm: number): number {
  if (!Number.isFinite(oneWayKm) || oneWayKm <= FREE_KM) return 0;
  return Math.round((oneWayKm - FREE_KM) * 2 * RATE_PER_KM);
}
