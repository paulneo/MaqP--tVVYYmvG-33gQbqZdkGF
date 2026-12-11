import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  computeFuelEconomy,
  computeTripCost,
  distanceFromOdometer,
  kmPerLiterToLitersPer100Km,
  kmPerLiterToMpgUk,
  kmPerLiterToMpgUs,
  litersPer100KmToKmPerLiter,
  mpgUsToKmPerLiter,
  type TripCostInput,
} from '../../src/lib/calculators/fuel-economy.ts'

const close = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

// Island defaults = page worked example.
// Rendimiento: odometer 12,350 km → 12,800 km, 36 L loaded at the second fill-up.
const odometerDefaults = { start: 12350, end: 12800 }
const litersDefault = 36
// Costo de viaje: 350 km one way, round trip, 12.5 km/l, 24 per litre, 4 people.
const tripDefaults: TripCostInput = {
  distanceKm: 350,
  consumption: 12.5,
  consumptionUnit: 'kmPerLiter',
  pricePerLiter: 24,
  roundTrip: true,
  people: 4,
}

describe('distanceFromOdometer', () => {
  it('distance = end − start (12,800 − 12,350 = 450 km)', () => {
    const r = distanceFromOdometer(odometerDefaults)
    assert.equal(r.valid, true)
    assert.equal(r.distanceKm, 450)
  })

  it('rejects end ≤ start, negative and missing readings with a Spanish message', () => {
    const cases: Array<[{ start: number; end: number }, RegExp]> = [
      [{ start: 12800, end: 12350 }, /mayor que la inicial/],
      [{ start: 12800, end: 12800 }, /mayor que la inicial/],
      [{ start: -5, end: 100 }, /negativas/],
      [{ start: Number.NaN, end: 100 }, /dos lecturas/],
      [{ start: 100, end: Number.POSITIVE_INFINITY }, /dos lecturas/],
    ]
    for (const [input, message] of cases) {
      const r = distanceFromOdometer(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.distanceKm))
    }
  })
})

describe('computeFuelEconomy (modo Rendimiento)', () => {
  it('page worked example: 450 km with 36 L gives 12.5 km/l and 8 L/100 km', () => {
    // Hand: 450 / 36 = 12.5 km/l; 100 × 36 / 450 = 3600 / 450 = 8 L/100 km
    const d = distanceFromOdometer(odometerDefaults).distanceKm
    const r = computeFuelEconomy({ distanceKm: d, liters: litersDefault })
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.kmPerLiter, 12.5, 1e-9)
    close(r.litersPer100Km, 8, 1e-9)
    // Hand: 36 / 450 = 0.08 L/km
    close(r.litersPerKm, 0.08, 1e-12)
  })

  it('mpg: US and UK gallons from the exact gallon and mile definitions', () => {
    // Hand, US: 12.5 km/l × 3.785411784 L/gal = 47.3176473 km/gal; / 1.609344 km/mi = 29.4018 mpg
    // Hand, UK: 12.5 × 4.54609 = 56.826125 km/gal; / 1.609344 = 35.3101 mpg
    // Cross-check with the published rule of thumb mpg(US) ≈ 235.215 / (L/100 km):
    // 235.215 / 8 = 29.402; mpg(UK) ≈ 282.481 / 8 = 35.310
    const r = computeFuelEconomy({ distanceKm: 450, liters: 36 })
    close(r.mpgUs, 29.4018, 0.0005)
    close(r.mpgUk, 35.3101, 0.0005)
    close(r.mpgUs, 235.215 / r.litersPer100Km, 0.001)
    close(r.mpgUk, 282.481 / r.litersPer100Km, 0.001)
  })

  it('second case: 600 km with 50 L gives 12 km/l and 8.33 L/100 km', () => {
    // Hand: 600 / 50 = 12; 100 × 50 / 600 = 8.333…
    const r = computeFuelEconomy({ distanceKm: 600, liters: 50 })
    close(r.kmPerLiter, 12, 1e-9)
    close(r.litersPer100Km, 8.3333, 0.0001)
  })

  it('rejects zero, negative and missing distance or litres', () => {
    const cases: Array<[{ distanceKm: number; liters: number }, RegExp]> = [
      [{ distanceKm: 0, liters: 36 }, /kilómetros recorridos/],
      [{ distanceKm: -450, liters: 36 }, /kilómetros recorridos/],
      [{ distanceKm: Number.NaN, liters: 36 }, /kilómetros recorridos/],
      [{ distanceKm: 450, liters: 0 }, /litros cargados/],
      [{ distanceKm: 450, liters: -1 }, /litros cargados/],
      [{ distanceKm: 450, liters: Number.NaN }, /litros cargados/],
    ]
    for (const [input, message] of cases) {
      const r = computeFuelEconomy(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      for (const v of [r.kmPerLiter, r.litersPer100Km, r.litersPerKm, r.mpgUs, r.mpgUk]) assert.ok(Number.isNaN(v))
    }
  })
})

describe('unit conversions', () => {
  it('km/l ↔ L/100 km: 12.5 km/l = 8 L/100 km, 20 km/l = 5 L/100 km', () => {
    // Hand: 100 / 12.5 = 8; 100 / 20 = 5; 100 / 8 = 12.5
    close(kmPerLiterToLitersPer100Km(12.5), 8, 1e-12)
    close(kmPerLiterToLitersPer100Km(20), 5, 1e-12)
    close(litersPer100KmToKmPerLiter(8), 12.5, 1e-12)
  })

  it('round trips: km/l → L/100 km → km/l and km/l → mpg(US) → km/l', () => {
    for (const x of [3.7, 8, 12.5, 17.2, 40]) {
      close(litersPer100KmToKmPerLiter(kmPerLiterToLitersPer100Km(x)), x, 1e-12)
      close(mpgUsToKmPerLiter(kmPerLiterToMpgUs(x)), x, 1e-12)
    }
  })

  it('30 mpg (US) is 12.754 km/l', () => {
    // Hand: 30 mi/gal × 1.609344 km/mi = 48.28032 km/gal; / 3.785411784 L/gal = 12.7543 km/l
    close(mpgUsToKmPerLiter(30), 12.7543, 0.0001)
  })

  it('UK mpg is US mpg × 4.54609 / 3.785411784 (≈ 1.20095)', () => {
    close(kmPerLiterToMpgUk(10) / kmPerLiterToMpgUs(10), 1.20095, 0.00001)
  })

  it('returns NaN for non-positive input', () => {
    for (const f of [kmPerLiterToLitersPer100Km, litersPer100KmToKmPerLiter, kmPerLiterToMpgUs, kmPerLiterToMpgUk, mpgUsToKmPerLiter]) {
      assert.ok(Number.isNaN(f(0)))
      assert.ok(Number.isNaN(f(-3)))
      assert.ok(Number.isNaN(f(Number.NaN)))
    }
  })
})

describe('computeTripCost (modo Costo de viaje)', () => {
  it('page worked example: 350 km round trip at 12.5 km/l and 24 per litre, 4 people', () => {
    // Hand: total distance 350 × 2 = 700 km; litres 700 / 12.5 = 56 L;
    // cost 56 × 24 = 1,344; per person 1,344 / 4 = 336; per km 1,344 / 700 = 1.92
    const r = computeTripCost(tripDefaults)
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.totalDistanceKm, 700, 1e-9)
    close(r.liters, 56, 1e-9)
    close(r.cost, 1344, 1e-9)
    close(r.costPerPerson, 336, 1e-9)
    close(r.costPerKm, 1.92, 1e-9)
    close(r.kmPerLiter, 12.5, 1e-9)
    close(r.litersPer100Km, 8, 1e-9)
  })

  it('consumption in L/100 km gives the same litres (8 L/100 km = 12.5 km/l)', () => {
    // Hand: 700 × 8 / 100 = 56 L
    const r = computeTripCost({ ...tripDefaults, consumption: 8, consumptionUnit: 'litersPer100Km' })
    close(r.liters, 56, 1e-9)
    close(r.cost, 1344, 1e-9)
    close(r.kmPerLiter, 12.5, 1e-9)
    close(r.litersPer100Km, 8, 1e-9)
  })

  it('one way and one person: 350 / 12.5 = 28 L, 28 × 24 = 672', () => {
    const r = computeTripCost({ ...tripDefaults, roundTrip: false, people: 1 })
    close(r.totalDistanceKm, 350, 1e-9)
    close(r.liters, 28, 1e-9)
    close(r.cost, 672, 1e-9)
    close(r.costPerPerson, 672, 1e-9)
  })

  it('second case: 480 km one way, 7.5 L/100 km, 1.65 per litre, 3 people', () => {
    // Hand: 480 × 7.5 / 100 = 36 L; 36 × 1.65 = 59.40; / 3 = 19.80
    const r = computeTripCost({
      distanceKm: 480,
      consumption: 7.5,
      consumptionUnit: 'litersPer100Km',
      pricePerLiter: 1.65,
      roundTrip: false,
      people: 3,
    })
    close(r.liters, 36, 1e-9)
    close(r.cost, 59.4, 1e-9)
    close(r.costPerPerson, 19.8, 1e-9)
  })

  it('rejects each invalid field with its own Spanish message', () => {
    const cases: Array<[TripCostInput, RegExp]> = [
      [{ ...tripDefaults, distanceKm: 0 }, /distancia/],
      [{ ...tripDefaults, distanceKm: Number.NaN }, /distancia/],
      [{ ...tripDefaults, consumption: 0 }, /consumo/],
      [{ ...tripDefaults, consumption: -8, consumptionUnit: 'litersPer100Km' }, /consumo/],
      [{ ...tripDefaults, consumptionUnit: 'mpg' as unknown as TripCostInput['consumptionUnit'] }, /unidad/],
      [{ ...tripDefaults, pricePerLiter: 0 }, /precio/],
      [{ ...tripDefaults, pricePerLiter: Number.NaN }, /precio/],
      [{ ...tripDefaults, people: 0 }, /personas/],
      [{ ...tripDefaults, people: 2.5 }, /personas/],
      [{ ...tripDefaults, people: Number.NaN }, /personas/],
    ]
    for (const [input, message] of cases) {
      const r = computeTripCost(input)
      assert.equal(r.valid, false)
      assert.match(r.error ?? '', message)
      for (const v of [r.liters, r.cost, r.costPerPerson, r.costPerKm]) assert.ok(Number.isNaN(v))
    }
  })
})
