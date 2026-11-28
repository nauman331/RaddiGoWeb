import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { RATES } from '../data/rates'

// Interactive scrap-value calculator (F1). Pure arithmetic on the six
// published per-kg rates — no new rates, no dealer quotes, no promise
// that any buyer will pay the calculated total. The totals are indicative
// only; the visitor must confirm the rate and weight with their buyer.
//
// Units: kilograms by default, with a maund option. A maund is 40 kg, so
// a weight entered in maunds is converted to kg (x 40) before it is
// multiplied by the per-kg rate, and the per-maund figure shown in each
// label is the same per-kg rate x 40. No rate is ever re-typed here —
// every figure comes from RATES, the single source of truth.
function formatRs(value: number): string {
    return `Rs. ${Math.round(value).toLocaleString('en-US')}`
}

type Unit = 'kg' | 'maund'

const CalculatorWidget: React.FC = () => {
    const [weights, setWeights] = useState<Record<string, string>>({})
    const [unit, setUnit] = useState<Unit>('kg')

    const setWeight = (key: string, value: string) => {
        // Strip thousands separators and spaces first, so pasting "1,000"
        // or "10 " works instead of being silently ignored. Then allow
        // only digits and one decimal point; empty means 0.
        const cleaned = value.replace(/[,\s]/g, '')
        if (cleaned !== '' && !/^\d*\.?\d*$/.test(cleaned)) return
        setWeights((prev) => ({ ...prev, [key]: cleaned }))
    }

    const switchUnit = (next: Unit) => {
        if (next === unit) return
        // Clear the entered weights: a number typed as kg must not be
        // silently re-read as maunds (or the reverse) — 10 kg is not
        // 10 maunds.
        setWeights({})
        setUnit(next)
    }

    const rows = RATES.map((r) => {
        const entered = parseFloat(weights[r.key] ?? '') || 0
        const kg = unit === 'maund' ? entered * 40 : entered
        return { ...r, entered, kg, total: kg * r.rate, perMaund: r.rate * 40 }
    })
    const combinedTotal = rows.reduce((sum, r) => sum + r.total, 0)
    const totalKg = rows.reduce((sum, r) => sum + r.kg, 0)
    const totalMaunds = totalKg / 40

    return (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 pt-5">
                <div className="flex gap-2" role="group" aria-label="Weight unit">
                    <button
                        type="button"
                        onClick={() => switchUnit('kg')}
                        aria-pressed={unit === 'kg'}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            unit === 'kg'
                                ? 'bg-brand-green text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                    >
                        Kilograms
                    </button>
                    <button
                        type="button"
                        onClick={() => switchUnit('maund')}
                        aria-pressed={unit === 'maund'}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                            unit === 'maund'
                                ? 'bg-brand-green text-white'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                    >
                        Maunds
                    </button>
                </div>
                <button
                    type="button"
                    onClick={() => setWeights({})}
                    className="rounded-full px-3 py-2 text-sm font-semibold text-slate-500 transition hover:bg-slate-100 hover:text-brand-dark"
                >
                    Clear all
                </button>
            </div>
            <p className="px-6 pt-4 text-sm text-slate-500">
                {unit === 'kg'
                    ? 'Enter the weight of each material in kilograms.'
                    : 'Enter the weight of each material in maunds. One maund is 40 kg, so the calculator converts each maund figure to kilograms before working out the total.'}
            </p>

            <div className="grid gap-4 p-6 sm:grid-cols-2">
                {rows.map((r) => (
                    <div key={r.key} className="rounded-xl bg-slate-50 p-4">
                        <label htmlFor={`calc-${r.key}`} className="block text-sm font-semibold text-brand-dark">
                            {unit === 'kg' ? `${r.name} — Rs. ${r.rate}/kg` : `${r.name} — Rs. ${r.perMaund.toLocaleString('en-US')}/maund`}
                        </label>
                        <div className="mt-2 flex items-center gap-2">
                            <input
                                id={`calc-${r.key}`}
                                type="text"
                                inputMode="decimal"
                                autoComplete="off"
                                placeholder="0"
                                value={weights[r.key] ?? ''}
                                onChange={(e) => setWeight(r.key, e.target.value)}
                                className="w-28 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-800 outline-none focus:border-brand-green"
                            />
                            <span className="text-sm text-slate-500">{unit === 'kg' ? 'kg' : 'maund'}</span>
                            <span className="ml-auto font-semibold text-brand-green">
                                {r.kg > 0 ? formatRs(r.total) : '—'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex flex-col gap-1 border-t border-slate-100 bg-slate-50 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <p className="text-sm font-semibold text-brand-dark">
                        Estimated total: <span className="text-lg text-brand-green">{formatRs(combinedTotal)}</span>
                    </p>
                    <p className="text-sm text-slate-500">
                        {totalKg > 0
                            ? unit === 'kg'
                                ? `${totalKg.toLocaleString('en-US')} kg in total, worked out from the rates on this site.`
                                : `${totalMaunds.toLocaleString('en-US')} maunds in total (${totalKg.toLocaleString('en-US')} kg), worked out from the rates on this site.`
                            : 'Type the weight of each material above. Weigh each one separately for a fair figure.'}
                    </p>
                </div>
                <NavLink
                    to="/live-rates"
                    className="mt-2 inline-block shrink-0 font-semibold text-brand-dark hover:text-brand-green sm:mt-0"
                >
                    See the rates →
                </NavLink>
            </div>

            <p className="border-t border-slate-100 px-6 py-4 text-sm text-slate-500">
                Indicative only. The total comes from the per-kg rates published on this site — it is not a promise
                of what any buyer will pay. Wet paper, damp cardboard, and mixed material are usually valued lower
                than clean, dry, separated material. Always confirm the rate and the weight with your buyer before
                you sell.
            </p>
        </div>
    )
}

export default CalculatorWidget
