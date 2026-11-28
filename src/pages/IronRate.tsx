import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import RateCheckedStamp from '../components/RateCheckedStamp'

const IronRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Iron (loha) scrap rate in Lahore today</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Iron is heavy, and that is good news. A gate, a grill and a bed frame add up fast. The
                    published household rate is <strong>Rs 110 per kg</strong>. One maund (40 kg) comes to
                    Rs 4,400. This page covers where iron hides at home, how buyers grade it, what rust and mixing
                    do to the offer, and how to prepare it before weighing. Rates are indicative: always confirm
                    the rate and the weight with your buyer before selling.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Iron rate in Lahore</h2>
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
                                <td className="px-5 py-4 font-semibold text-brand-dark">Household iron (separated)</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 110/kg</td>
                                <td className="px-5 py-4 text-slate-600">What a home seller is usually offered for iron separated from other scrap.</td>
                            </tr>
                            <tr className="border-t border-slate-100">
                                <td className="px-5 py-4 font-semibold text-brand-dark">Household iron, per maund</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 4,400/maund</td>
                                <td className="px-5 py-4 text-slate-600">One maund is 40 kg: 40 × Rs 110.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Where the weight is</h2>
                <p className="mt-3 text-slate-600">
                    Look around the house and the pattern is clear. Gates and grills. Window frames and security
                    bars. Bed frames and old furniture. Rebar offcuts from any construction work. Drums and steel
                    tins. The bodies of old appliances such as washing machines and fridges, once the copper motor
                    and wiring have been taken out.
                </p>
                <p className="mt-3 text-slate-600">
                    Old water tanks, vehicle parts, and tools that are beyond repair are iron too. Because iron is
                    heavy, even a small pile adds up. An old gate and a set of grills can easily weigh 100 kg or
                    more. At Rs 110 per kg, 100 kg comes to Rs 11,000.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">HMS, rebar and rust: how buyers grade iron</h2>
                <p className="mt-3 text-slate-600">
                    Buyers grade iron by type and condition. The main bulk grade is HMS, heavy melting steel. It
                    is the thick, solid iron that goes back into furnaces. In the wholesale mandi trade around
                    Misri Shah and Badami Bagh, HMS grades change hands at roughly Rs 172–192 per kg.
                </p>
                <p className="mt-3 text-slate-600">
                    The household rate of Rs 110 per kg is what a home seller is usually offered for separated
                    iron in small quantities. The buyer pays for collection, transport and sorting, then sells
                    onward in bulk.
                </p>
                <p className="mt-3 text-slate-600">
                    Rebar (saria), the steel bars left over from construction, is usually graded with structural
                    iron. Clean, straight offcuts are easier to value than bent, concrete-covered pieces.
                    Structural iron covers angles, channels, girders and frames. Cast iron, from old machinery
                    parts and heavy fittings, is denser and heavier, and a buyer may grade it on its own.
                    Stainless steel is a different metal again. It does not rust like ordinary iron, and it is
                    valued separately. Keep it apart and ask your buyer which rate applies.
                </p>
                <p className="mt-3 text-slate-600">
                    Light surface rust is normal on old iron and is usually accepted without much argument. Heavy
                    corrosion, flaking, pitting and metal eaten away, reduces the value, because less usable metal
                    is left. Iron left out in the rain keeps rusting, so storing it under cover protects its value.
                </p>
                <p className="mt-3 text-slate-600">
                    Mixing is the bigger problem. A pile of iron mixed with wood, plastic, concrete or copper is
                    valued at the lowest rate in the pile. Or the buyer deducts for the non-metal weight. This
                    deduction is called katt. Remove wood and plastic attachments where you easily can. Keep
                    copper, brass and aluminium out of the iron pile entirely. Those metals are worth far more on
                    their own, and mixing them into iron gives the value away.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Before the weighing</h2>
                <p className="mt-3 text-slate-600">
                    Separate iron from every other metal first. Copper, brass and aluminium each have their own,
                    much higher rate. Pull off wood, plastic and concrete where it comes away easily.
                </p>
                <p className="mt-3 text-slate-600">
                    Keep the iron dry. Rain spreads rust and adds water weight that a buyer will not pay for.
                    Stack pieces neatly so they can be weighed and loaded without a long argument. Weigh the pile
                    on your own scale first if you can.
                </p>
                <p className="mt-3 text-slate-600">
                    Large pieces are usually fine, but ask your buyer what size they can handle. Some prefer long
                    bars cut down for transport.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What an old gate is worth</h2>
                <p className="mt-3 text-slate-600">
                    Fifty kilograms of household iron at Rs 110 per kg comes to Rs 5,500. One maund (40 kg) comes
                    to Rs 4,400. A larger load, an old gate and grills weighing 200 kg, comes to Rs 22,000. These
                    are examples worked out from the published rate. A buyer may adjust the offer for the condition
                    of the iron or the size of the load. Work out your own total first and compare it with the
                    offer you are given.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Why is iron so cheap compared with copper?</strong> Iron is abundant and heavy, and it
                    is used in huge quantities. Each kilogram is worth far less than a kilogram of copper, which is
                    scarcer and in steady demand for electrical work.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Does rust make iron worthless?</strong> No. Light surface rust is normal and usually
                    accepted. Heavy corrosion and flaking reduce the offer, because less usable metal is left.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Should I cut large pieces before selling?</strong> Ask your buyer first. Large pieces are
                    usually fine, but some buyers prefer long bars cut down so they fit their transport.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Is steel the same as iron for selling?</strong> Mild steel is usually grouped with iron
                    by buyers. Stainless steel is different. It does not rust like ordinary iron, so keep it apart
                    and ask which rate applies.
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
                    Also see: <NavLink to="/copper-rate-lahore" className="font-semibold text-brand-green underline">Copper (tamba) rate in Lahore →</NavLink>
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 26 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default IronRate
