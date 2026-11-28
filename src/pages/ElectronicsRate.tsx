import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import RateCheckedStamp from '../components/RateCheckedStamp'

const ElectronicsRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Electronics &amp; e-waste scrap rate in Lahore</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Old phones, laptops, chargers and broken appliances are e-waste. They are worth more than
                    most people expect, because they contain copper wiring, circuit boards and other metals. The
                    published household rate is <strong>Rs 200 per kg</strong> for electronics scrap. One maund
                    (40 kg) comes to Rs 8,000. But two things matter more than the price. Wipe your data before
                    you sell. And keep batteries separate. This page explains what is worth more inside a device,
                    how to separate batteries and screens safely, and the one step you must take before selling
                    any device that held your data. Rates are indicative: always confirm the rate and the weight
                    with your buyer before selling.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Electronics rate in Lahore</h2>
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
                                <td className="px-5 py-4 font-semibold text-brand-dark">Electronics / e-waste (mixed)</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 200/kg</td>
                                <td className="px-5 py-4 text-slate-600">What a home seller is usually offered for mixed electronics scrap.</td>
                            </tr>
                            <tr className="border-t border-slate-100">
                                <td className="px-5 py-4 font-semibold text-brand-dark">Electronics / e-waste, per maund</td>
                                <td className="px-5 py-4 font-semibold text-brand-green">Rs 8,000/maund</td>
                                <td className="px-5 py-4 text-slate-600">One maund is 40 kg: 40 × Rs 200.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What is actually worth money inside a device</h2>
                <p className="mt-3 text-slate-600">
                    The value of electronics varies far more by item than any other scrap. Circuit boards and the
                    copper wiring inside a device are usually the most valuable parts.
                </p>
                <p className="mt-3 text-slate-600">
                    A dead laptop and a dead phone are not worth the same per kilogram. The laptop has more board,
                    more copper and more metal in it.
                </p>
                <p className="mt-3 text-slate-600">
                    Working or repairable items may be worth more than scrap value. A phone that still switches
                    on, or a laptop with a working screen, may be worth more as a second-hand device than as
                    scrap. Ask before you sell it by weight.
                </p>
                <p className="mt-3 text-slate-600">
                    Do not break devices apart yourself if you do not know what is inside. Some parts are sharp,
                    some hold a charge, and batteries can be dangerous if punctured. A buyer who handles e-waste
                    every day has the tools and the practice. Let them do the dismantling, and ask them how they
                    grade the items you bring.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Batteries out. Screens wrapped.</h2>
                <p className="mt-3 text-slate-600">
                    Remove batteries where you safely can, and keep them in their own bag, away from general scrap.
                    Never puncture, crush or burn a battery, especially a swollen one, and keep batteries away from
                    heat.
                </p>
                <p className="mt-3 text-slate-600">
                    A swollen or damaged battery should be handed to a buyer who handles batteries, not thrown
                    into a mixed pile. Broken screens are sharp and are handled separately by buyers, so keep them
                    apart from other scrap and wrap them so nobody is cut.
                </p>
                <p className="mt-3 text-slate-600">
                    Keep batteries and broken screens out of the paper and plastic piles entirely. They do not
                    belong with ordinary household scrap.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Wipe it before you sell it</h2>
                <p className="mt-3 text-slate-600">
                    This is the step people forget, and it matters more than the price. Erase phones, laptops,
                    tablets and hard drives before you sell them. Remove SIM cards and memory cards, sign out of
                    your accounts, and use the device&apos;s factory reset or erase option.
                </p>
                <p className="mt-3 text-slate-600">
                    Photos, messages, passwords and banking apps can sit on a device long after you stop using it.
                    If you cannot wipe a device, because it will not switch on, for example, ask the buyer what
                    happens to its storage. Or keep the storage drive and sell the rest of the device.
                </p>
                <p className="mt-3 text-slate-600">
                    A hard drive or memory card costs nothing to keep, and it is the only part of an old device
                    that can still harm you after you have sold it.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Where e-waste is traded in Lahore</h2>
                <p className="mt-3 text-slate-600">
                    Hall Road and Bilal Ganj are known market areas in Lahore for electronics and e-waste, where many
                    buyers trade in old devices, parts and scrap. Prices there are set by comparison between buyers,
                    so it pays to ask more than one.
                </p>
                <p className="mt-3 text-slate-600">
                    This site does not list or recommend specific shops. Compare offers yourself, confirm the rate
                    and the weight, and work out your own total before agreeing.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Five kilos of old devices, worked out</h2>
                <p className="mt-3 text-slate-600">
                    Five kilograms of electronics scrap at Rs 200 per kg comes to Rs 1,000. Ten kilograms comes to
                    Rs 2,000. One maund (40 kg) comes to Rs 8,000. These are examples worked out from the published
                    rate. A buyer may adjust the offer for the type and condition of the items, and working or
                    repairable devices may be worth more than the scrap rate. Work out your own total first and
                    compare it with the offer you are given.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Is my old phone worth more than Rs 200 per kg?</strong> It depends on the model and
                    condition. A working phone may be worth more as a second-hand device than as scrap. Ask before
                    you sell it by weight.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>What do I do with a swollen battery?</strong> Do not use it, do not puncture it, and keep
                    it away from heat. Hand it to a buyer who handles batteries, and keep it out of general scrap.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Can I sell a broken TV?</strong> Yes, as e-waste. Keep the broken screen separate and
                    wrapped, remove any batteries from the remote, and confirm the rate with your buyer first.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Should I remove the hard drive from an old laptop?</strong> If it holds your data and you
                    cannot wipe it, yes. Keep the drive and sell the rest. The drive is the part that can still
                    harm you after the sale.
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

export default ElectronicsRate
