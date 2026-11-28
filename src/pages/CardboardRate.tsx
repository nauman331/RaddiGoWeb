import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import RateCheckedStamp from '../components/RateCheckedStamp'

const CardboardRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Cardboard (gatta) rate in Lahore today</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Cardboard arrives with every delivery and every new appliance, and it piles up fast. The
                    household rate is <strong>Rs 30 per kg</strong>. One maund (40 kg) comes to Rs 1,200. This
                    page explains the difference between corrugated cardboard and thin mixed board, why flattening
                    and drying matter, and how to prepare boxes so you are offered a fair price. Rates are
                    indicative: always confirm the rate and the weight with your buyer before selling.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Cardboard rate in Lahore</h2>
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
                                <td className="px-5 py-4 font-semibold text-brand-dark">Cardboard (clean, dry, flattened)</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 30/kg</td>
                                <td className="px-5 py-4 text-slate-600">What a home seller is usually offered for clean, dry cardboard.</td>
                            </tr>
                            <tr className="border-t border-slate-100">
                                <td className="px-5 py-4 font-semibold text-brand-dark">Cardboard, per maund</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 1,200/maund</td>
                                <td className="px-5 py-4 text-slate-600">One maund is 40 kg: 40 × Rs 30.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="mt-3 text-slate-600">
                    Corrugated cardboard, the grade dealers call OCC, trades in the mandi at roughly Rs 42–52 per
                    kg in bulk. The household rate of Rs 30 per kg is what a home seller is usually offered for
                    clean, dry cardboard in small quantities. The buyer pays for collection, transport and sorting,
                    then sells onward in bulk. Keeping boxes clean, dry and flattened is the closest a home seller
                    can get to the better grades.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Corrugated or thin board? Check the edge</h2>
                <p className="mt-3 text-slate-600">
                    Not all board is the same. Corrugated cardboard is the standard grade. It has a fluted, wavy
                    layer sandwiched between two flat sheets, and you can see the wave if you look at a cut edge.
                    Delivery boxes, appliance packaging and shop cartons are usually corrugated, and this is the
                    board the published rate is for.
                </p>
                <p className="mt-3 text-slate-600">
                    Thin cereal-box board, the stiff grey board of food packets and shoe boxes, is mixed board, and
                    it is valued lower than corrugated cardboard. Keep it in its own pile.
                </p>
                <p className="mt-3 text-slate-600">
                    Waxed boxes, plastic-coated boxes and boxes soaked with oil or food are valued differently
                    again. Ask your buyer which rate applies, and do not mix them into the corrugated pile, or the
                    whole pile may be valued at the lower rate.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Flatten it. Keep it dry.</h2>
                <p className="mt-3 text-slate-600">
                    Flatten every box before you stack it. A flattened box takes a fraction of the space of an open
                    one, stacks neatly, and is far easier to weigh and load. And weight is what you are paid for.
                </p>
                <p className="mt-3 text-slate-600">
                    Tape can usually stay on. Remove plastic wrapping, foam inserts and any non-cardboard packing
                    before you flatten.
                </p>
                <p className="mt-3 text-slate-600">
                    Keep cardboard dry above all else. Wet cardboard is heavy but valued lower, because water adds
                    weight that is not board, and damp board is harder to recycle. A stack left in the rain can
                    also go mouldy and may be refused. Store boxes indoors or under cover, off a damp floor. If a
                    box has been rained on, let it dry fully, or keep the wet part separate from the dry part.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Where the pile comes from</h2>
                <p className="mt-3 text-slate-600">
                    Online delivery boxes are the biggest source for most homes now, followed by appliance
                    packaging. A fridge or washing machine box alone is several kilograms. Shops and offices
                    produce cartons in larger amounts, and moving house produces a sudden pile of boxes.
                </p>
                <p className="mt-3 text-slate-600">
                    Because cardboard is light, the weight builds slowly. It takes a good stack of flattened boxes
                    to reach a maund. That is why keeping them dry and separate from newspaper matters. Newspaper
                    is worth Rs 80 per kg, cardboard Rs 30, and a mixed pile is valued at the lower rate.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">A stack of boxes, worked out</h2>
                <p className="mt-3 text-slate-600">
                    Forty kilograms of cardboard at Rs 30 per kg comes to Rs 1,200. Ten kilograms, a stack of
                    delivery boxes, comes to Rs 300. One maund (40 kg) comes to Rs 1,200. These are examples worked
                    out from the published rate. A buyer may adjust the offer for the condition of the board or the
                    size of the load. Work out your own total first and compare it with the offer you are given.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Why is cardboard cheaper than newspaper?</strong> Cardboard is bulky and light, so a
                    kilogram takes up far more space than a kilogram of dense newsprint. It is worth less per
                    kilogram for that reason.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Does wet cardboard still sell?</strong> Sometimes, but at a lower rate. Water adds weight
                    that is not board, and damp board is harder to recycle. Dry it first if you can, or keep the wet
                    part separate.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Can I mix cardboard with newspaper?</strong> No. Newspaper is worth Rs 80 per kg and
                    cardboard Rs 30, so a mixed pile is valued at the lower rate. Keep them in separate piles.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Do I need to remove tape and labels?</strong> Tape can usually stay on. Remove plastic
                    wrapping, foam and any non-cardboard packing before you flatten the boxes.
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
                    Also see: <NavLink to="/newspaper-rate-lahore" className="font-semibold text-brand-green underline">Newspaper (akhbar) rate in Lahore →</NavLink>
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 26 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default CardboardRate
