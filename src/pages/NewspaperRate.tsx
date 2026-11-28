import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import RateCheckedStamp from '../components/RateCheckedStamp'

const NewspaperRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Newspaper (akhbar) raddi rate in Lahore today</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Old newspaper is the scrap almost every Lahore home produces. A daily paper, a few magazines,
                    old notebooks. The household rate is <strong>Rs 80 per kg</strong> for clean, dry, bundled
                    newspaper. One maund (40 kg) comes to Rs 3,200. People search for this rate more than almost
                    any other: &ldquo;paper raddi rate today&rdquo; and &ldquo;old newspaper rate per kg near
                    me&rdquo;. This page explains what counts as newspaper, why dry paper pays more, and how to
                    bundle it. Rates are indicative: always confirm the rate and the weight with your buyer before
                    selling.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Newspaper rate in Lahore</h2>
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
                                <td className="px-5 py-4 font-semibold text-brand-dark">Old newspaper (clean, dry, bundled)</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 80/kg</td>
                                <td className="px-5 py-4 text-slate-600">What a home seller is usually offered for clean, dry newsprint.</td>
                            </tr>
                            <tr className="border-t border-slate-100">
                                <td className="px-5 py-4 font-semibold text-brand-dark">Old newspaper, per maund</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 3,200/maund</td>
                                <td className="px-5 py-4 text-slate-600">One maund is 40 kg: 40 × Rs 80.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-3 text-slate-600">
                    Clean, sorted old newspaper, the grade dealers call ONP, trades in the mandi at roughly
                    Rs 70–90 per kg. The household rate of Rs 80 sits inside that range. That is a good sign. A
                    home seller who keeps newspaper clean, dry and bundled is already close to the market rate.
                    Wet, mixed or dirty paper trades lower. Condition matters more for paper than for almost any
                    other scrap.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Dry paper pays. Wet paper does not.</h2>
                <p className="mt-3 text-slate-600">
                    This is the single most important thing about selling paper. Wet paper weighs more, but it is
                    valued lower. Water adds weight that is not paper, and damp fibres are harder to recycle.
                </p>
                <p className="mt-3 text-slate-600">
                    Never sprinkle water on paper to add weight. Buyers check, and a wet bundle can be refused
                    outright. Store newspapers indoors, away from rain and leaks. Keep them off a damp floor.
                </p>
                <p className="mt-3 text-slate-600">
                    Damp bundles can also go mouldy. Mouldy paper is difficult to handle and may be turned away.
                    If a bundle has been rained on, spread the sheets out to dry before you bundle them again. Or
                    accept that the wet part will be valued lower, and keep it separate from the dry part.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What counts as newspaper, and what does not</h2>
                <p className="mt-3 text-slate-600">
                    Plain newsprint is the standard. Daily newspapers, old and new, with nothing else mixed in.
                    Old books, notebooks and office paper are usually valued with paper too, but ask your buyer.
                    Some buyers grade books separately, and hard covers and spiral bindings are not paper.
                </p>
                <p className="mt-3 text-slate-600">
                    Glossy magazines and coated paper are valued differently from plain newsprint. Keep them in
                    their own pile and ask which rate applies.
                </p>
                <p className="mt-3 text-slate-600">
                    Cardboard is a different material with its own rate, Rs 30 per kg. Never mix it into the
                    newspaper pile. A bundle that is half cardboard will be valued at the lower rate, or the buyer
                    will sort it and pay for the paper only. The same goes for plastic covers, polythene bags and
                    food-stained paper. Take them out before you bundle.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How to tie a bundle a buyer likes</h2>
                <p className="mt-3 text-slate-600">
                    Tie newspapers into flat, even bundles with string. Flat bundles stack neatly, are easy to
                    weigh and easy to load. Keep the bundles a size you can lift comfortably.
                </p>
                <p className="mt-3 text-slate-600">
                    Remove plastic sleeves, covers and any non-paper items before tying. A few staples are normal
                    and usually fine. Keep different paper types apart: newspaper in one pile, books in another,
                    glossy magazines in a third. A sorted pile takes a few minutes longer to prepare and is worth
                    more than a mixed sack.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">A month of papers, worked out</h2>
                <p className="mt-3 text-slate-600">
                    Twenty-five kilograms of old newspaper at Rs 80 per kg comes to Rs 2,000. Ten kilograms comes
                    to Rs 800. One maund (40 kg) comes to Rs 3,200. These are examples worked out from the
                    published rate. A buyer may adjust the offer for the condition of the paper or the size of the
                    load. Work out your own total first and compare it with the offer you are given.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Why does wet newspaper pay less?</strong> Water adds weight that is not paper, and damp
                    fibres are harder to recycle. A dry bundle is worth more per kilogram than a wet one, even though
                    the wet one weighs more.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>How often do newspaper rates change?</strong> Rates move with the market, so they can
                    change over time. Check this page again before you sell, and confirm the rate with your buyer on
                    the day.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Do old books count as newspaper?</strong> Usually they are valued with paper, but ask
                    your buyer first. Some buyers grade books separately, and hard covers and spiral bindings are not
                    paper.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Can I use the Lahore rate in another city?</strong> Only as a rough guide. Prices vary by
                    place as well as by material, so confirm the rate with a buyer in your own city before you sell.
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

export default NewspaperRate
