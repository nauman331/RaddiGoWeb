import React from 'react'

import { NavLink } from 'react-router-dom'

import Navbar from '../components/layout/Navbar'

import Footer from '../components/layout/Footer'

import { RATES } from '../data/rates'


// F2 — public rate-history log.
//
// Every rate check is recorded here with its REAL date: the date the six
// rates were actually re-checked or confirmed, and whether any rate
// changed. Checks where nothing changed are logged too ("checked, no
// change"), because the check itself is the evidence of maintenance.
// The first real check happened on 24 Nov 2026 (no change). NEVER backdate
// an entry and NEVER invent a past check or a past rate value: the log
// starts from the first real check.

// The check log: one entry per real rate check, newest first.
const checks = [
    {
        date: '1 Dec 2026',
        result: 'Checked — no change',
        detail: 'All six published rates were re-checked against current market listings and none of them moved, so the published rates are unchanged: Newspaper Rs 80/kg, Plastic Rs 40/kg, Iron Rs 110/kg, Electronics Rs 200/kg, Copper Rs 1800/kg, Cardboard Rs 30/kg.',
    },
    {
        date: '24 Nov 2026',
        result: 'Checked — no change',
        detail: 'All six published rates were re-checked against current market listings and none of them moved, so the published rates are unchanged: Newspaper Rs 80/kg, Plastic Rs 40/kg, Iron Rs 110/kg, Electronics Rs 200/kg, Copper Rs 1800/kg, Cardboard Rs 30/kg.',
    },
]


const RateHistory: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Rate history</h1>
                <p className="mt-4 text-lg text-slate-600">
                    This is a public log of every rate check on this site. Each entry records the date the six rates
                    were actually re-checked or confirmed, and whether any rate changed. A check that finds no change
                    is still logged. The check itself is the proof that the rates are looked after.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Rates as published</h2>
                <p className="mt-3 text-slate-600">
                    These are the six rates published on this site right now, and the starting point of this log:
                </p>

                <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                    <table className="w-full min-w-[420px] text-left">
                        <thead className="bg-slate-50">
                            <tr>
                                <th scope="col" className="px-5 py-3 text-sm font-semibold text-brand-dark">Material</th>
                                <th scope="col" className="px-5 py-3 text-sm font-semibold text-brand-dark">Rate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {RATES.map((r) => (
                                <tr key={r.key} className="border-t border-slate-100">
                                    <td className="px-5 py-4 font-semibold text-brand-dark">{r.name}</td>
                                    <td className="px-5 py-4 font-semibold text-brand-green">Rs. {r.rate}/kg</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Check log</h2>
                <div className="mt-6 space-y-6">
                    {checks.map((check) => (
                        <article key={check.date} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                            <p className="text-sm font-semibold text-brand-green">{check.date}</p>
                            <h3 className="mt-2 text-xl font-bold text-brand-dark">{check.result}</h3>
                            <p className="mt-2 text-slate-600">{check.detail}</p>
                        </article>
                    ))}
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How a check works</h2>
                <p className="mt-3 text-slate-600">At a check, each of the six rates is confirmed one by one. If a rate has moved, the new rate is published on the live rates page, the old rate stays in this log next to the new one, and the change is noted on the updates page.</p>
                <p className="mt-3 text-slate-600">If nothing has moved, the log records “checked, no change” with the date. The date on an entry is always the date the check actually happened.</p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        View live rates
                    </NavLink>
                    <NavLink to="/calculator" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Scrap value calculator →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}


export default RateHistory
