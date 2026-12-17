import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  DAYS_PER_MONTH,
  DAYS_PER_YEAR,
  DC_AC_RATIO_MAX,
  DC_AC_RATIO_MIN,
  DEFAULT_HSP,
  DEFAULT_PANEL_AREA_M2,
  DEFAULT_PANEL_WP,
  DEFAULT_PERFORMANCE_RATIO,
  DEFAULT_SPACING_FACTOR,
  DOD_BY_CHEMISTRY,
  sizeBatteryBank,
  sizeSolarSystem,
  toMonthlyKwh,
} from '../../src/lib/calculators/solar-pv.ts'

// Island defaults = page worked example:
//   500 kWh per CFE bimester, HSP 5.0, PR 0.80, 550 W panels, 100 % coverage,
//   2.6 m² per panel, spacing factor 1.2
//   off-grid: 2 days of autonomy, 48 V, LiFePO4 (DoD 0.8)
const close = (actual: number, expected: number, tolerance = 0.001) =>
  assert.ok(Math.abs(actual - expected) <= tolerance, `expected ${expected}, got ${actual}`)

const base = {
  consumption: 500,
  period: 'bimester' as const,
  hsp: 5.5,
  performanceRatio: 0.8,
  panelWp: 550,
  coveragePercent: 100,
  panelAreaM2: 2.6,
  spacingFactor: 1.2,
}

describe('constants', () => {
  it('uses the documented defaults and assumptions', () => {
    assert.equal(DAYS_PER_MONTH, 30)
    assert.equal(DAYS_PER_YEAR, 365)
    assert.equal(DEFAULT_HSP, 5)
    assert.equal(DEFAULT_PANEL_WP, 550)
    assert.equal(DEFAULT_PERFORMANCE_RATIO, 0.8)
    assert.equal(DEFAULT_PANEL_AREA_M2, 2.6)
    assert.equal(DEFAULT_SPACING_FACTOR, 1.2)
    assert.equal(DC_AC_RATIO_MIN, 1)
    assert.equal(DC_AC_RATIO_MAX, 1.3)
    assert.equal(DOD_BY_CHEMISTRY.lifepo4, 0.8)
    assert.equal(DOD_BY_CHEMISTRY['lead-acid'], 0.5)
  })
})

describe('toMonthlyKwh', () => {
  it('converts bimester, month and day consumption to kWh per month', () => {
    // Hand: 500 kWh per bimester / 2 = 250 kWh per month
    close(toMonthlyKwh(500, 'bimester'), 250, 1e-9)
    close(toMonthlyKwh(250, 'month'), 250, 1e-9)
    // Hand: 8 kWh/day × 30 days = 240 kWh per month
    close(toMonthlyKwh(8, 'day'), 240, 1e-9)
  })
})

describe('sizeSolarSystem', () => {
  it('500 kWh/bimester, HSP 5.5, PR 0.8 → 1.894 kWp → 3.44 → 4 panels of 550 W', () => {
    // Hand: 500 / 2 = 250 kWh/month; 250 / 30 = 8.3333 kWh/day
    // P = 8.3333 / (5.5 × 0.8) = 8.3333 / 4.4 = 1.89394 kWp
    // N = 1893.94 W / 550 W = 3.4435 → round up → 4 panels
    // Installed = 4 × 550 = 2200 W = 2.2 kWp
    // Production = 2.2 × 5.5 × 0.8 = 9.68 kWh/day; × 30 = 290.4 kWh/month; × 365 = 3533.2 kWh/year
    // Coverage achieved = 9.68 / 8.3333 = 1.16160 → 116.16 %
    // Roof = 4 × 2.6 × 1.2 = 12.48 m² (panels alone 10.4 m²)
    // Inverter AC range = 2.2 / 1.3 = 1.6923 kW to 2.2 / 1.0 = 2.2 kW
    const r = sizeSolarSystem(base)
    assert.equal(r.valid, true)
    assert.equal(r.error, undefined)
    close(r.monthlyKwh, 250, 1e-9)
    close(r.dailyKwh, 8.33333)
    close(r.targetDailyKwh, 8.33333)
    close(r.requiredKwp, 1.89394)
    close(r.exactPanels, 3.44353)
    assert.equal(r.panels, 4)
    close(r.installedKwp, 2.2, 1e-9)
    close(r.dailyProductionKwh, 9.68, 1e-9)
    close(r.monthlyProductionKwh, 290.4, 1e-9)
    close(r.annualProductionKwh, 3533.2, 1e-9)
    close(r.coverageAchievedPercent, 116.16, 1e-6)
    close(r.panelsAreaM2, 10.4, 1e-9)
    close(r.roofAreaM2, 12.48, 1e-9)
    close(r.inverterMinKw, 1.69231)
    close(r.inverterMaxKw, 2.2, 1e-9)
  })

  it('island defaults (HSP 5.0): 2.083 kWp → 3.79 → 4 panels, 8.8 kWh/day', () => {
    // Hand: 8.3333 / (5 × 0.8) = 2.08333 kWp; 2083.33 / 550 = 3.7879 → 4 panels
    // Production 2.2 × 5 × 0.8 = 8.8 kWh/day; × 30 = 264 kWh/month; × 365 = 3212 kWh/year
    const r = sizeSolarSystem({ ...base, hsp: DEFAULT_HSP })
    close(r.requiredKwp, 2.08333)
    close(r.exactPanels, 3.78788)
    assert.equal(r.panels, 4)
    close(r.monthlyProductionKwh, 264, 1e-9)
    close(r.annualProductionKwh, 3212, 1e-9)
  })

  it('coverage percent scales the target: 50 % of 300 kWh/month, HSP 5, PR 0.75, 450 W', () => {
    // Hand: 300 / 30 = 10 kWh/day; × 0.5 = 5 kWh/day
    // P = 5 / (5 × 0.75) = 5 / 3.75 = 1.33333 kWp; 1333.33 / 450 = 2.963 → 3 panels
    // Installed 1.35 kWp; production 1.35 × 5 × 0.75 = 5.0625 kWh/day → 50.625 % of 10
    const r = sizeSolarSystem({
      ...base,
      consumption: 300,
      period: 'month',
      hsp: 5,
      performanceRatio: 0.75,
      panelWp: 450,
      coveragePercent: 50,
    })
    close(r.targetDailyKwh, 5, 1e-9)
    close(r.requiredKwp, 1.33333)
    assert.equal(r.panels, 3)
    close(r.installedKwp, 1.35, 1e-9)
    close(r.dailyProductionKwh, 5.0625, 1e-9)
    close(r.coverageAchievedPercent, 50.625, 1e-9)
  })

  it('daily input: 12 kWh/day, HSP 4, PR 0.8, 600 W → 3.75 kWp → exactly 6.25 → 7 panels', () => {
    // Hand: P = 12 / (4 × 0.8) = 12 / 3.2 = 3.75 kWp; 3750 / 600 = 6.25 → 7
    const r = sizeSolarSystem({
      ...base,
      consumption: 12,
      period: 'day',
      hsp: 4,
      panelWp: 600,
    })
    close(r.monthlyKwh, 360, 1e-9)
    close(r.requiredKwp, 3.75, 1e-9)
    assert.equal(r.panels, 7)
  })

  it('does not add a panel when the exact count is a whole number despite float noise', () => {
    // Hand: 330 kWh/month / 30 = 11 kWh/day; 11 / (5 × 0.8) = 2.75 kWp; 2750 / 550 = 5.000 → 5
    const r = sizeSolarSystem({ ...base, consumption: 330, period: 'month', hsp: 5 })
    close(r.exactPanels, 5, 1e-9)
    assert.equal(r.panels, 5)
  })

  it('rejects invalid input with a message and NaN results', () => {
    const cases: [Partial<typeof base>, RegExp][] = [
      [{ consumption: 0 }, /consumo/],
      [{ consumption: -10 }, /consumo/],
      [{ consumption: Number.NaN }, /consumo/],
      [{ hsp: 0 }, /horas solares pico/],
      [{ hsp: 13 }, /horas solares pico/],
      [{ hsp: Number.POSITIVE_INFINITY }, /horas solares pico/],
      [{ performanceRatio: 0 }, /rendimiento/],
      [{ performanceRatio: 1.2 }, /rendimiento/],
      [{ panelWp: 0 }, /potencia del panel/],
      [{ coveragePercent: 0 }, /porcentaje/],
      [{ coveragePercent: 101 }, /porcentaje/],
      [{ panelAreaM2: 0 }, /área/],
      [{ spacingFactor: 0.9 }, /separación/],
    ]
    for (const [patch, message] of cases) {
      const r = sizeSolarSystem({ ...base, ...patch })
      assert.equal(r.valid, false, JSON.stringify(patch))
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.requiredKwp))
      assert.ok(Number.isNaN(r.panels))
      assert.ok(Number.isNaN(r.roofAreaM2))
    }
  })
})

describe('sizeBatteryBank', () => {
  it('5 kWh/day, 2 days, 48 V, DoD 0.8 → 12.5 kWh → 260.4 Ah', () => {
    // Hand: usable = 5 × 2 = 10 kWh; nominal = 10 / 0.8 = 12.5 kWh
    // Ah = 12 500 Wh / 48 V = 260.4167 Ah
    const r = sizeBatteryBank({ dailyKwh: 5, autonomyDays: 2, voltage: 48, depthOfDischarge: 0.8 })
    assert.equal(r.valid, true)
    close(r.usableKwh, 10, 1e-9)
    close(r.nominalKwh, 12.5, 1e-9)
    close(r.ampHours, 260.4167)
  })

  it('lead-acid (DoD 0.5) doubles the nominal energy: 5 kWh/day, 1 day, 12 V → 833.3 Ah', () => {
    // Hand: 5 × 1 / 0.5 = 10 kWh; 10 000 / 12 = 833.333 Ah
    const r = sizeBatteryBank({
      dailyKwh: 5,
      autonomyDays: 1,
      voltage: 12,
      depthOfDischarge: DOD_BY_CHEMISTRY['lead-acid'],
    })
    close(r.nominalKwh, 10, 1e-9)
    close(r.ampHours, 833.333)
  })

  it('island defaults: 8.333 kWh/day, 2 days, 48 V, DoD 0.8 → 20.83 kWh → 434.0 Ah', () => {
    // Hand: 8.3333 × 2 = 16.6667 kWh; / 0.8 = 20.8333 kWh; 20 833.3 / 48 = 434.028 Ah
    const r = sizeBatteryBank({
      dailyKwh: 250 / 30,
      autonomyDays: 2,
      voltage: 48,
      depthOfDischarge: 0.8,
    })
    close(r.nominalKwh, 20.8333)
    close(r.ampHours, 434.028)
  })

  it('rejects invalid input with a message and NaN results', () => {
    const ok = { dailyKwh: 5, autonomyDays: 2, voltage: 48, depthOfDischarge: 0.8 }
    const cases: [Partial<typeof ok>, RegExp][] = [
      [{ dailyKwh: 0 }, /energía diaria/],
      [{ autonomyDays: 0 }, /días de autonomía/],
      [{ autonomyDays: -1 }, /días de autonomía/],
      [{ voltage: 0 }, /tensión/],
      [{ voltage: Number.NaN }, /tensión/],
      [{ depthOfDischarge: 0 }, /profundidad de descarga/],
      [{ depthOfDischarge: 1.1 }, /profundidad de descarga/],
    ]
    for (const [patch, message] of cases) {
      const r = sizeBatteryBank({ ...ok, ...patch })
      assert.equal(r.valid, false, JSON.stringify(patch))
      assert.match(r.error ?? '', message)
      assert.ok(Number.isNaN(r.nominalKwh))
      assert.ok(Number.isNaN(r.ampHours))
    }
  })
})
