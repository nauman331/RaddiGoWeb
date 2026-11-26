import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import RateCheckedStamp from '../components/RateCheckedStamp'

const PlasticRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Plastic scrap rate in Lahore today</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Mixed household plastic — bottles, containers, cups and packaging — is the scrap every home
                    produces fastest. The published household rate is <strong>Rs 40 per kg</strong> for mixed plastic.
                    But not all plastic is the same: PET bottles, HDPE containers and PP cups are different materials
                    with different values. This page explains the types, why sorting matters, and how to prepare
                    plastic so you are offered a fair price. Rates are indicative: always confirm the rate and the
                    weight with your buyer before selling.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Plastic rate in Lahore</h2>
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
                                <td className="px-5 py-4 font-semibold text-brand-dark">Mixed household plastic</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 40/kg</td>
                                <td className="px-5 py-4 text-slate-600">The rate a home seller is typically offered for mixed, unsorted plastic.</td>
                            </tr>
                            <tr className="border-t border-slate-100">
                                <td className="px-5 py-4 font-semibold text-brand-dark">Mixed household plastic, per maund</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 1,600/maund</td>
                                <td className="px-5 py-4 text-slate-600">One maund is 40 kg: 40 × Rs 40.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-3 text-slate-600">
                    The gap between the household rate and the top plastic grades is wide, and it is worth
                    understanding. Clean PET bottles — the clear bottles used for water and cold drinks — trade in the
                    mandi at roughly Rs 142–160 per kg when they are clean and sorted in bulk. Household mixed
                    plastic is Rs 40 per kg because it is mixed: a sack of bottles, cups, containers and packaging
                    needs sorting, washing and drying before it can be sold on, and the buyer pays for that work. The
                    more of the sorting you do yourself, the closer your load gets to the better grades — ask your
                    buyer whether separated PET bottles earn a better rate than mixed plastic.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Plastic types: PET, HDPE and PP</h2>
                <p className="mt-3 text-slate-600">
                    Most household plastic falls into three types, and the small triangle with a number printed on
                    the packaging tells you which is which. PET — usually marked 1 — is the clear plastic of drink
                    bottles. It is the most valuable common plastic, because it is easy to recycle back into new
                    bottles and fibre. HDPE — usually marked 2 — is the stiffer plastic of detergent and shampoo
                    bottles, jerry cans and crates. PP — usually marked 5 — is the plastic of yogurt cups, bottle
                    caps and food containers.
                </p>
                <p className="mt-3 text-slate-600">
                    Other plastics — thin shopping bags, mixed food packaging and foam — are usually valued lower, and
                    some buyers do not buy them at all. Thin bags in particular are rarely bought, because they are
                    light, hard to sort and hard to recycle. Ask your buyer which types they accept before you carry a
                    sack to them, and keep the types you can identify in separate bags.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How to prepare plastic before selling</h2>
                <p className="mt-3 text-slate-600">
                    Rinse bottles and containers so no food or drink is left inside, then let them dry — wet plastic
                    is heavier but valued lower, and food waste in a sack can spoil the whole load. Separate bottles
                    from other plastic where you can, and keep caps apart if it is easy: caps are often a different
                    plastic (PP) from the bottle (PET). Remove labels only if they come off easily — that is not
                    usually necessary. Keep plastic out of the paper and cardboard piles, and keep anything sharp or
                    dirty out of the sack entirely.
                </p>
                <p className="mt-3 text-slate-600">
                    Squeeze the air out of bottles and flatten them if you can — a sack of flat bottles holds far
                    more weight than a sack of full ones, and weight is what you are paid for. Store plastic in a dry
                    place; a sack left in the rain gains water weight that no buyer will pay for.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Worked example</h2>
                <p className="mt-3 text-slate-600">
                    Working out a total is simple. Twenty kilograms of mixed household plastic at Rs 40 per kg comes
                    to Rs 800. Five kilograms — a sack of bottles and containers — comes to Rs 200. One maund
                    (40 kg) comes to Rs 1,600. These are examples worked out from the published rate. A buyer may
                    adjust the offer for the condition of the plastic or the size of the load, and may offer a better
                    rate for clean, separated PET bottles, so work out your own total first and compare it with the
                    offer you are given.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Why is mixed plastic only Rs 40 when PET bottles trade higher?</strong> Because the buyer
                    pays for the sorting, washing and drying. A mixed sack needs that work; a clean sack of separated
                    PET bottles needs less of it, which is why it can earn more.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Do I need to remove labels?</strong> Usually not. Labels that come off easily can be
                    removed, but most buyers do not require it. Rinsing and drying matter far more.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Are shopping bags worth selling?</strong> Thin shopping bags are rarely bought — they are
                    light, hard to sort and hard to recycle. Ask your buyer; do not assume they will be accepted.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>What about broken plastic chairs and crates?</strong> Hard plastic items are usually
                    accepted as plastic scrap, but ask your buyer first — large items may need to be broken down, and
                    the rate may differ from bottles.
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
                    Also see: <NavLink to="/cardboard-rate-lahore" className="font-semibold text-brand-green underline">Cardboard (gatta) rate in Lahore →</NavLink>
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 26 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default PlasticRate
