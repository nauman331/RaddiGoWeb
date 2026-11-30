import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import SellScrapCta from '../components/SellScrapCta'

// Brass (peetal) rate page - written 30 Nov 2026.
// Honest scope: RaddiGo does NOT publish a verified brass rate yet.
// No Rs/kg figure is stated anywhere on this page. The rate changes
// with the type of brass, its purity and the day's market, so the page
// explains the types and the grading, and sends the seller to a
// verified dealer for today's rate. When the weekly rate check verifies
// a brass rate, add it here and in rates.ts the same day.
const BrassRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Brass (peetal) scrap rate in Lahore</h1>
                <p className="mt-4 text-lg text-slate-600">There is no single fixed brass rate in Lahore, and this page says so plainly. RaddiGo does not publish a verified brass rate yet, because the rate changes with the type of brass, its purity and the day&apos;s market. For today&apos;s rate, ask a verified dealer on WhatsApp below and compare it with one more offer before you sell.</p>
                <p className="mt-3 text-lg text-slate-600">RaddiGo&apos;s last full rate check was 24 Nov 2026 and covered six materials: newspaper, plastic, iron, electronics, copper and cardboard. Brass is not in that list yet. The next check can add it, and this page will be updated the same day a verified brass rate exists.</p>
                <p className="mt-4 text-sm text-slate-500">
                    Rate checks: <NavLink to="/rate-history" className="font-semibold underline">see the full rate history →</NavLink>
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Yellow brass and red brass are priced differently</h2>
                <p className="mt-3 text-slate-600">
                    Most brass at home is yellow brass. Taps, mixers, locks, door handles, hinges and
                    plumbing fittings are usually yellow brass. It is the common grade and the one most
                    buyers see every day.
                </p>
                <p className="mt-3 text-slate-600">
                    Red brass, also called gunmetal, is a different mix. Old valves, pump parts and some
                    older fittings are red brass. It looks darker and redder than yellow brass, and buyers
                    grade it separately. Do not mix the two in one pile. A mixed pile is valued at the
                    lower grade in the pile.
                </p>
                <p className="mt-3 text-slate-600">
                    Plated brass is another trap. A fitting that looks like brass on the outside may be
                    steel or zinc underneath, with only a thin brass coat. Scratch a hidden edge and look
                    at the metal below the surface. A magnet helps too: solid brass is not magnetic, while
                    a steel fitting under the plating will pull a magnet.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Where brass hides at home</h2>
                <p className="mt-3 text-slate-600">
                    Start in the bathroom and the kitchen. Old taps and mixers, shower fittings, pipe
                    joints and valves. Then the doors: locks, handles, hinges, bolts and knockers. Old
                    brass utensils, plates and decoration pieces count too, as do the fittings from a
                    broken water pump or motor.
                </p>
                <p className="mt-3 text-slate-600">
                    Brass is not heavy, so a single tap is worth very little on its own. It adds up when
                    you collect it over time. Keep a small box for brass fittings and sell it with your
                    next load of copper, which is the metal it is closest to in value.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How buyers grade brass</h2>
                <p className="mt-3 text-slate-600">
                    Buyers grade brass by type, cleanliness and how much other material is attached to
                    it. Clean, solid brass with no attachments gets the best offer. Brass still screwed
                    to steel plates, mixed with plastic washers or coated in paint and dirt is graded
                    lower, or the buyer deducts for the non-brass weight. This deduction is called katt.
                </p>
                <p className="mt-3 text-slate-600">
                    The buyer also looks at the size of the load. A kilo or two of taps is a small sale
                    and may be offered a lower rate than a larger, well-sorted load. That is normal in
                    the trade. It is one more reason to collect brass over time instead of selling a
                    single fitting.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Before the weighing</h2>
                <p className="mt-3 text-slate-600">
                    Separate brass from iron, copper and aluminium first. Each metal has its own rate,
                    and brass mixed into an iron pile is paid as iron. Pull off steel screws, plastic
                    washers and rubber seals where they come away easily.
                </p>
                <p className="mt-3 text-slate-600">
                    Keep the brass dry and clean. Wipe off heavy dirt and let wet pieces dry before
                    weighing. Ask the buyer to weigh in front of you and to show you the scale. Work
                    out what you expect before the weighing, so you can judge the offer against your
                    own figure.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Is brass worth more than iron?</strong> Yes, far more. Brass is a
                    non-ferrous metal like copper and aluminium. Iron is heavy and common, so each
                    kilogram is worth much less. Never mix brass into an iron pile.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Can I sell a single tap?</strong> You can, but the amount will be small.
                    Brass pays by weight, and one tap weighs very little. Collect fittings over time
                    and sell them together.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Does chrome plating lower the value?</strong> A thin chrome coat on solid
                    brass is usually accepted. A steel fitting with a brass-coloured coat is not brass
                    at all, and a buyer will grade it as steel.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Why does the brass rate change from day to day?</strong> Brass follows
                    the metals market, and the buyer&apos;s own costs for transport and sorting change
                    too. That is why this page gives no fixed figure and points you to today&apos;s
                    rate instead.
                </p>

                <SellScrapCta material="Brass" />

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
                    {' '}and <NavLink to="/iron-rate-lahore" className="font-semibold text-brand-green underline">Iron (loha) rate in Lahore →</NavLink>
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 30 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default BrassRate
