import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import SellScrapCta from '../components/SellScrapCta'

// Battery rate page - written 30 Nov 2026.
// Honest scope: RaddiGo does NOT publish a verified battery rate yet.
// No Rs/kg figure is stated anywhere on this page. Dead lead-acid
// batteries (car, truck, UPS, inverter) are bought by weight for their
// lead, and the rate changes with size and the day's market, so the page
// explains what buyers pay for and the safety rules, and sends the
// seller to a verified dealer for today's rate. When the weekly rate
// check verifies a battery rate, add it here and in rates.ts the same
// day. Safety is the first section after the intro: lead-acid batteries
// hold acid and must never be opened.
const BatteryRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Battery scrap rate in Lahore</h1>
                <p className="mt-4 text-lg text-slate-600">A dead car or UPS battery is still worth money, because it is bought by weight for the lead inside it. RaddiGo does not publish a verified battery rate yet, because the rate changes with the size of the battery and the day&apos;s market. For today&apos;s rate, ask a verified dealer on WhatsApp below and compare it with one more offer before you sell.</p>
                <p className="mt-3 text-lg text-slate-600">One rule comes before any rate. A lead-acid battery holds acid. Never open it, never tip it over, and never let a child near it. The safety section below comes first for a reason.</p>
                <p className="mt-4 text-sm text-slate-500">
                    Rate checks: <NavLink to="/rate-history" className="font-semibold underline">see the full rate history →</NavLink>
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Safety first: acid, weight and children</h2>
                <p className="mt-3 text-slate-600">
                    Keep the battery upright at all times. Acid leaks from a tipped battery and burns
                    skin, clothes and floors. If acid touches your skin, wash it off with plenty of
                    water straight away and get medical advice if it keeps hurting.
                </p>
                <p className="mt-3 text-slate-600">
                    Never break a battery open and never drain the acid out. Draining acid is dangerous
                    and it also lowers what the battery is worth, because the buyer pays for the whole
                    battery as it is. Keep dead batteries out of the reach of children and away from
                    food and drinking water. Wash your hands after handling one.
                </p>
                <p className="mt-3 text-slate-600">
                    Batteries are heavy. A truck battery can weigh more than a child. Lift with your
                    legs, not your back, and ask for help rather than carrying one on your own. Wear
                    gloves if you have them.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What buyers actually pay for</h2>
                <p className="mt-3 text-slate-600">
                    A buyer pays for weight and lead. The lead plates inside the battery are the value.
                    A bigger battery has more lead and weighs more, so it pays more. A small car battery
                    and a large truck battery are not the same sale, even though both are dead.
                </p>
                <p className="mt-3 text-slate-600">
                    The case must be intact. A cracked case that has leaked acid is worth less, because
                    lead and acid have already been lost. A battery with its terminals and caps in place
                    is the easiest sale. Leave the terminals on unless your buyer asks you to remove
                    them.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Which batteries sell as scrap</h2>
                <p className="mt-3 text-slate-600">
                    Car batteries are the most common. Truck and tractor batteries are the same type,
                    only bigger and heavier. Home UPS and inverter batteries are usually the same
                    lead-acid type, and solar home systems use similar batteries too. All of these are
                    bought by weight.
                </p>
                <p className="mt-3 text-slate-600">
                    Small batteries are different. Phone and laptop batteries are lithium, not lead-acid,
                    and they go to electronics scrap, not to the battery buyer. See the electronics page
                    for those. Dry-cell torch batteries are not bought as scrap in the same way, so ask
                    your buyer before you carry them over.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Before the weighing</h2>
                <p className="mt-3 text-slate-600">
                    Keep the battery upright and dry. Wipe off mud and dust from the case so the weight
                    you see is the battery, not the dirt on it. Do not add water or anything else to
                    the battery. Do not drain it.
                </p>
                <p className="mt-3 text-slate-600">
                    Ask the buyer to weigh in front of you and to show you the scale. A battery is
                    heavy enough that even a small error in the weight is real money, so check the
                    number yourself before you agree to the sale.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Is a dead battery still worth anything?</strong> Yes. A dead battery is
                    sold for its lead and its weight, not for its charge. Even a battery that holds no
                    charge at all is bought as scrap.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Does a bigger battery pay more?</strong> Generally yes, because it weighs
                    more and holds more lead. The exact amount depends on the weight and the day&apos;s
                    rate, so ask for today&apos;s rate first.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Can I sell a phone or laptop battery here?</strong> No, not as a lead-acid
                    battery. Those are lithium batteries and they belong with electronics scrap. See
                    the electronics rate page for them.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Why is there no fixed battery rate on this page?</strong> The rate moves
                    with the size of the battery and the day&apos;s market, and RaddiGo has not
                    verified a battery rate in its published checks yet. The WhatsApp button below
                    gives you today&apos;s rate from a verified dealer.
                </p>

                <SellScrapCta material="Battery" />

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        See all Lahore rates
                    </NavLink>
                    <NavLink
                        to="/electronics-rate-lahore"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Electronics rate in Lahore
                    </NavLink>
                </div>
                <p className="mt-6 text-slate-600">
                    Also see: <NavLink to="/safety" className="font-semibold text-brand-green underline">Scrap handling safety tips →</NavLink>
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 30 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default BatteryRate
