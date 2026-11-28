import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const cities = [
    { name: 'Lahore', detail: 'Covered. The per-kg rates and guides on this site are written for Lahore scrap sellers.' },
    { name: 'Islamabad', detail: 'Not covered yet. No separate rates published — use the Lahore rates only as a rough guide.' },
    { name: 'Rawalpindi', detail: 'Not covered yet. No separate rates published — use the Lahore rates only as a rough guide.' },
    { name: 'Karachi', detail: 'Not covered yet. No separate rates published — use the Lahore rates only as a rough guide.' },
]

const Coverage: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Coverage: which cities this site covers</h1>
                <p className="mt-4 text-lg text-slate-600">
                    RaddiGo is an information site, not a pickup service. So “coverage” here means something
                    different. It means which cities the rates and guides are written for — not where a service runs.
                    Lahore is the focus. Other cities are listed honestly, with no separate rates published for them
                    yet.
                </p>

                <div className="mt-10 space-y-6">
                    {cities.map((city) => (
                        <div key={city.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-brand-dark">{city.name}</h2>
                            <p className="mt-2 text-slate-600">{city.detail}</p>
                        </div>
                    ))}
                </div>

                <p className="mt-10 text-slate-600">
                    If you live outside Lahore, use the Lahore rates only as a rough guide and confirm the rate with a
                    buyer in your own city — prices vary by place as well as by material and market.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How to use Lahore rates outside Lahore</h2>
                <p className="mt-3 text-slate-600">
                    Outside Lahore, the rates here are still useful — as a rough guide, nothing more. Scrap prices
                    change from city to city. Transport costs differ. Local demand for recycled material differs. The
                    number of buyers differs. A rate that holds in Lahore may be higher or lower somewhere else. The
                    safe way is to use the Lahore rate to get a rough idea of what your material is worth, then ask
                    two or three buyers in your own city and compare. The sorting advice on this site works the same
                    everywhere: keep paper dry, separate the materials, weigh each one on its own.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What coverage means on this site</h2>
                <p className="mt-3 text-slate-600">
                    RaddiGo runs no pickup service anywhere, so coverage is not a service area. It is the list of
                    cities the rates and guides are written for. Lahore is the focus, because that is where the
                    published rates come from. Other cities are listed without a rate, so that nobody mistakes a
                    Lahore rate for a local price. If your city is not listed at all, the same rule applies. Use the
                    Lahore rates only as a rough guide.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Why rates differ from city to city</h2>
                <p className="mt-3 text-slate-600">
                    Three things usually move a local price. First, transport. Scrap has to travel to where it is
                    reused, and longer trips cost more. Second, local demand. A city with more recycling activity may
                    pay more for the same material. Third, quantity. Where a material is collected in larger amounts,
                    handling it is simpler, and the price can show that. None of these stay fixed. That is why the
                    same kilo of newspaper or iron can be worth a different amount in different cities — and why
                    asking a local buyer matters more than any published guide.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">If your city is not listed</h2>
                <p className="mt-3 text-slate-600">
                    Start with the Lahore rate for your material, and treat it as a starting point, not a promise. Ask
                    more than one local buyer for their per-kg rate, and ask for each material separately. Weigh each
                    material on its own. Keep paper and cardboard dry. Work out your total yourself before you agree
                    to anything. If the local offer is very different from the Lahore guide, ask why. The condition of
                    the material, the quantity, or the local market may explain it.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Why are there only Lahore rates?</strong> Because these are the rates this site can stand
                    behind. Publishing a rate for a city without checking it would mislead sellers. Other cities stay
                    listed without a rate until one can be given honestly.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Will other cities be added?</strong> Possibly, if reliable local rates can be published.
                    But no date is promised.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Can I use these rates in Karachi or Islamabad?</strong> Only as a rough guide. Always
                    confirm the rate with a buyer in your own city, and compare more than one offer before you sell.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        View live rates
                    </NavLink>
                    <NavLink to="/contact" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Contact us →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Coverage
