/**
 * Car fuel economy (rendimiento) and trip fuel cost.
 *
 *   km/l      = d (km) / V (L)                       full-tank method
 *   L/100 km  = 100 × V (L) / d (km) = 100 / (km/l)
 *   L/km      = V (L) / d (km)
 *   mpg (US)  = km/l × 3.785411784 / 1.609344 ≈ km/l × 2.352146
 *   mpg (UK)  = km/l × 4.54609 / 1.609344     ≈ km/l × 2.824809
 *
 * Trip cost:
 *   D (km)    = d × 2 when the trip is a round trip, else d
 *   V (L)     = D / (km/l) = D × (L/100 km) / 100
 *   Cost      = V × price per litre
 *   Per head  = Cost / N people
 *
 * Exact definitions: 1 mile = 1.609344 km, 1 US gallon = 3.785411784 L,
 * 1 imperial (UK) gallon = 4.54609 L.
 */

export const KM_PER_MILE = 1.609344
export const LITERS_PER_US_GALLON = 3.785411784
export const LITERS_PER_UK_GALLON = 4.54609

const isPositive = (n: number) => Number.isFinite(n) && n > 0

/** km/l ↔ L/100 km (the same function is its own inverse: 100 / x). */
export function kmPerLiterToLitersPer100Km(kmPerLiter: number): number {
  return isPositive(kmPerLiter) ? 100 / kmPerLiter : Number.NaN
}

export function litersPer100KmToKmPerLiter(litersPer100Km: number): number {
  return isPositive(litersPer100Km) ? 100 / litersPer100Km : Number.NaN
}

export function kmPerLiterToMpgUs(kmPerLiter: number): number {
  return isPositive(kmPerLiter) ? (kmPerLiter * LITERS_PER_US_GALLON) / KM_PER_MILE : Number.NaN
}

export function kmPerLiterToMpgUk(kmPerLiter: number): number {
  return isPositive(kmPerLiter) ? (kmPerLiter * LITERS_PER_UK_GALLON) / KM_PER_MILE : Number.NaN
}

export function mpgUsToKmPerLiter(mpg: number): number {
  return isPositive(mpg) ? (mpg * KM_PER_MILE) / LITERS_PER_US_GALLON : Number.NaN
}

export type OdometerInput = {
  /** Odometer reading when the tank was filled the first time, km. */
  start: number
  /** Odometer reading at the next fill-up, km. */
  end: number
}

export type OdometerResult = {
  valid: boolean
  error?: string
  distanceKm: number
}

/** Distance driven between two odometer readings. */
export function distanceFromOdometer({ start, end }: OdometerInput): OdometerResult {
  if (!Number.isFinite(start) || !Number.isFinite(end)) {
    return { valid: false, error: 'Ingrese las dos lecturas del odómetro.', distanceKm: Number.NaN }
  }
  if (start < 0 || end < 0) {
    return {
      valid: false,
      error: 'Las lecturas del odómetro no pueden ser negativas.',
      distanceKm: Number.NaN,
    }
  }
  if (end <= start) {
    return {
      valid: false,
      error: 'La lectura final del odómetro debe ser mayor que la inicial.',
      distanceKm: Number.NaN,
    }
  }
  return { valid: true, distanceKm: end - start }
}

export type FuelEconomyInput = {
  /** Distance driven since the previous full tank, km. */
  distanceKm: number
  /** Litres loaded to fill the tank again, L. */
  liters: number
}

export type FuelEconomyResult = {
  valid: boolean
  error?: string
  kmPerLiter: number
  litersPer100Km: number
  litersPerKm: number
  mpgUs: number
  mpgUk: number
}

const invalidEconomy = (error: string): FuelEconomyResult => ({
  valid: false,
  error,
  kmPerLiter: Number.NaN,
  litersPer100Km: Number.NaN,
  litersPerKm: Number.NaN,
  mpgUs: Number.NaN,
  mpgUk: Number.NaN,
})

/** Fuel economy from distance and litres (full-tank method). */
export function computeFuelEconomy({ distanceKm, liters }: FuelEconomyInput): FuelEconomyResult {
  if (!isPositive(distanceKm)) {
    return invalidEconomy('Ingrese los kilómetros recorridos (un número mayor que cero).')
  }
  if (!isPositive(liters)) {
    return invalidEconomy('Ingrese los litros cargados (un número mayor que cero).')
  }
  const kmPerLiter = distanceKm / liters
  return {
    valid: true,
    kmPerLiter,
    litersPer100Km: (100 * liters) / distanceKm,
    litersPerKm: liters / distanceKm,
    mpgUs: kmPerLiterToMpgUs(kmPerLiter),
    mpgUk: kmPerLiterToMpgUk(kmPerLiter),
  }
}

export type ConsumptionUnit = 'kmPerLiter' | 'litersPer100Km'

export type TripCostInput = {
  /** One-way distance, km. */
  distanceKm: number
  /** Vehicle consumption, in the unit given by consumptionUnit. */
  consumption: number
  consumptionUnit: ConsumptionUnit
  /** Fuel price per litre, any currency. */
  pricePerLiter: number
  /** Doubles the distance. */
  roundTrip: boolean
  /** People sharing the cost, whole number ≥ 1. */
  people: number
}

export type TripCostResult = {
  valid: boolean
  error?: string
  totalDistanceKm: number
  kmPerLiter: number
  litersPer100Km: number
  liters: number
  cost: number
  costPerPerson: number
  costPerKm: number
}

const invalidTrip = (error: string): TripCostResult => ({
  valid: false,
  error,
  totalDistanceKm: Number.NaN,
  kmPerLiter: Number.NaN,
  litersPer100Km: Number.NaN,
  liters: Number.NaN,
  cost: Number.NaN,
  costPerPerson: Number.NaN,
  costPerKm: Number.NaN,
})

/** Litres and fuel cost of a trip. */
export function computeTripCost(input: TripCostInput): TripCostResult {
  const { distanceKm, consumption, consumptionUnit, pricePerLiter, roundTrip, people } = input

  if (!isPositive(distanceKm)) {
    return invalidTrip('Ingrese la distancia del viaje en kilómetros (mayor que cero).')
  }
  if (!isPositive(consumption)) {
    return invalidTrip('Ingrese el consumo del vehículo (un número mayor que cero).')
  }
  if (consumptionUnit !== 'kmPerLiter' && consumptionUnit !== 'litersPer100Km') {
    return invalidTrip('Elija la unidad del consumo: km/l o L/100 km.')
  }
  if (!isPositive(pricePerLiter)) {
    return invalidTrip('Ingrese el precio por litro (mayor que cero).')
  }
  if (!Number.isInteger(people) || people < 1) {
    return invalidTrip('El número de personas debe ser un número entero, 1 o más.')
  }

  const totalDistanceKm = roundTrip ? distanceKm * 2 : distanceKm
  const kmPerLiter =
    consumptionUnit === 'kmPerLiter' ? consumption : litersPer100KmToKmPerLiter(consumption)
  const liters =
    consumptionUnit === 'kmPerLiter'
      ? totalDistanceKm / consumption
      : (totalDistanceKm * consumption) / 100
  const cost = liters * pricePerLiter

  return {
    valid: true,
    totalDistanceKm,
    kmPerLiter,
    litersPer100Km:
      consumptionUnit === 'litersPer100Km' ? consumption : kmPerLiterToLitersPer100Km(consumption),
    liters,
    cost,
    costPerPerson: cost / people,
    costPerKm: cost / totalDistanceKm,
  }
}
