import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import RateCheckedStamp from '../components/RateCheckedStamp'

const CopperRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Copper (tamba) scrap rate in Lahore today</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Copper — tamba — is the highest-value common scrap found in a Lahore home. The published
                    household rate is <strong>Rs 1800 per kg</strong>. This page explains what that rate covers, how
                    copper grades differ, where copper hides in your home, and how to prepare it so you are offered a
                    fair price. Rates are indicative: always confirm the rate and the weight with your buyer before
                    selling.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Copper rate in Lahore</h2>
                <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm">
                    <table className="w-full min-w-[520px] text-left">
                        <thead className="bg-slate-50">
                            <tr>
                                <th scope="col" className="px-5 py-3 text-sm font-semibold text-brand-dark">Material</th>
                                <th scope="col" className="px-5 py-3 text-sm font-semibold text-brand-dark">Rate</th>
                                <th scope="col" className="px-5 py-3 text-sm font-semibold text-brand-dark">Notes</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-t border-slate-100">
                                <td className="px-5 py-4 font-semibold text-brand-dark">Household copper (mixed, as collected)</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 1800/kg</td>
                                <td className="px-5 py-4 text-slate-600">The rate a home seller is typically offered for separated copper.</td>
                            </tr>
                            <tr className="border-t border-slate-100">
                                <td className="px-5 py-4 font-semibold text-brand-dark">Household copper, per maund</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 72,000/maund</td>
                                <td className="px-5 py-4 text-slate-600">One maund is 40 kg: 40 × Rs 1800.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Copper grades: why offers differ</h2>
                <p className="mt-3 text-slate-600">
                    Copper is not one single price. Buyers grade it by how clean and pure it is, and the grade
                    decides the offer. Clean, bare, bright copper wire — the grade dealers call Millberry — is the
                    top grade. In the wholesale mandi trade it changes hands at roughly Rs 2600–2800 per kg. Mixed
                    copper, which includes wire with insulation still on, copper mixed with solder or other metals,
                    and pipe offcuts, trades lower in the mandi, roughly Rs 2350–2530 per kg.
                </p>
                <p className="mt-3 text-slate-600">
                    The published household rate of Rs 1800 per kg is what a home seller is typically offered for
                    separated copper in small quantities. The gap is not a mistake: a buyer collecting small loads
                    from homes pays for transport, sorting, stripping and storage, and sells onward in bulk. What
                    matters for you is the household rate — the mandi ranges are shown so you can see where your
                    copper sits in the chain, and why a clean, stripped load is worth more than a tangled, mixed one.
                    A buyer who offers far below the household rate for clean copper is worth questioning, and a
                    second offer costs nothing but a little time.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Where copper is found at home</h2>
                <p className="mt-3 text-slate-600">
                    Most homes hold more copper than their owners realise. Old electrical wiring is the biggest
                    source: the cables inside walls, extension leads, and the wires of broken appliances. Electric
                    motors hold copper windings — ceiling fans, washing machines, fridge compressors, water pumps and
                    air conditioners all contain copper, and an old AC unit&apos;s copper pipes and coils are worth
                    separating. Plumbing is another source: copper water pipes and fittings in older homes.
                </p>
                <p className="mt-3 text-slate-600">
                    Smaller amounts hide in phone chargers, laptop cables, old radios and the wiring inside a broken
                    UPS or stabiliser. Copper is reddish-brown and does not stick to a magnet, which is the simplest
                    way to tell it apart from steel. Brass (peetal) looks similar but is yellowish — it is a
                    different metal and is valued separately, so keep it apart from copper rather than mixing the two.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How to prepare copper before selling</h2>
                <p className="mt-3 text-slate-600">
                    Preparation is where most of the value is won or lost. Strip insulation from wire by hand or with
                    a wire stripper — clean bare wire is the top grade. Never burn the plastic (PVC) insulation off:
                    the smoke is toxic, and burnt copper loses purity, so a buyer will pay less for it, not more.
                    Separate copper from iron, steel and brass before weighing — mixed piles are valued at the lowest
                    rate in the pile.
                </p>
                <p className="mt-3 text-slate-600">
                    Keep copper dry; it does not rust like iron, but damp, dirty copper is harder to grade. Weigh your
                    copper on your own scale first if you can, so you know the number before the buyer weighs it. And
                    keep the pieces together in one bag or box — small, clean, separated loads are the easiest for a
                    buyer to value fairly.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Worked example</h2>
                <p className="mt-3 text-slate-600">
                    Working out a total is simple. Three kilograms of household copper at Rs 1800 per kg comes to
                    Rs 5,400. Half a kilogram — the wire from a couple of old extension leads and a broken charger —
                    comes to Rs 900. One maund (40 kg) comes to Rs 72,000. These are examples worked out from the
                    published rate. A buyer may adjust the offer for the condition of the copper or the size of the
                    load, so work out your own total first and compare it with the offer you are given.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Why is copper worth so much more than iron or cardboard?</strong> Copper is in steady
                    demand for electrical work, wiring and motors, and it is rarely found in large amounts at home,
                    so each kilogram is worth far more than a kilogram of bulky, common material.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Does burning the wire insulation help?</strong> No. Burning PVC gives off toxic smoke,
                    and the burnt copper that is left is less pure, so buyers pay less for it. Strip wire by hand
                    instead.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>What about brass taps and fittings?</strong> Brass is a different metal — an alloy of
                    copper and zinc — and it is valued separately from copper. Keep it in its own pile and ask your
                    buyer which rate applies.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>How do I know the weighing is fair?</strong> Weigh your copper at home first if you can,
                    and watch the buyer&apos;s scale when it is weighed. Ask for the weight and the rate to be stated
                    before you agree.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        See all Lahore rates
                    </NavLink>
                    <NavLink
                        to="/calculator"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Work out your scrap&apos;s value
                    </NavLink>
                </div>
                <p className="mt-6 text-slate-600">
                    Also see: <NavLink to="/iron-rate-lahore" className="font-semibold text-brand-green underline">Iron (loha) rate in Lahore →</NavLink>
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 26 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default CopperRate
