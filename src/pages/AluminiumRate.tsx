import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import SellScrapCta from '../components/SellScrapCta'

// Aluminium rate page - written 30 Nov 2026.
// Honest scope: RaddiGo does NOT publish a verified aluminium rate yet.
// No Rs/kg figure is stated anywhere on this page. Aluminium is valued
// by its form (extrusion, cast, sheet, cans), so the page explains the
// forms and the grading, and sends the seller to a verified dealer for
// today's rate. When the weekly rate check verifies an aluminium rate,
// add it here and in rates.ts the same day.
const AluminiumRate: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Aluminium scrap rate in Lahore</h1>
                <p className="mt-4 text-lg text-slate-600">Aluminium has no single rate in Lahore, because the form decides the value. A window frame, a cooking pot, a roofing sheet and a drinks can are all aluminium, and a buyer pays differently for each. RaddiGo does not publish a verified aluminium rate yet. For today&apos;s rate, ask a verified dealer on WhatsApp below and compare it with one more offer before you sell.</p>
                <p className="mt-3 text-lg text-slate-600">RaddiGo&apos;s last full rate check was 24 Nov 2026 and covered six materials: newspaper, plastic, iron, electronics, copper and cardboard. Aluminium is not in that list yet. The next check can add it, and this page will be updated the same day a verified aluminium rate exists.</p>
                <p className="mt-4 text-sm text-slate-500">
                    Rate checks: <NavLink to="/rate-history" className="font-semibold underline">see the full rate history →</NavLink>
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Four forms, four values</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Extrusions</strong> are the long, shaped pieces: window and door frames,
                    railings and channels. They are usually clean, solid aluminium, and buyers like them.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Cast aluminium</strong> is the thick, moulded metal: cooking pots, pans,
                    engine parts and old machine housings. It is heavier per piece but often mixed with
                    other metals, so the buyer checks it more closely.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Sheet aluminium</strong> covers roofing sheets, panels and trays. Thin sheets
                    with paint or coating are graded lower than clean, bare sheet.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Cans and foil</strong> are the lightest form. Drinks cans and foil are real
                    aluminium, but they weigh almost nothing. You need a large bag of cans before the
                    amount is worth the trip. Foil with food stuck to it is usually not accepted.
                </p>
                <p className="mt-3 text-slate-600">
                    The rule is simple: keep the four forms apart. A mixed pile is valued at the lowest
                    form in the pile, and you give the difference away.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Where aluminium hides at home</h2>
                <p className="mt-3 text-slate-600">
                    Old window and door frames are the biggest single source in most houses. Then the
                    kitchen: pots, pans, trays, pressure cookers and old utensils. Drinks cans from the
                    house and the shop. Roofing sheets and panels from any repair work. Old cables are
                    sometimes aluminium with a steel core, which a buyer grades separately, so keep them
                    apart from clean aluminium.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">The magnet test and other quick checks</h2>
                <p className="mt-3 text-slate-600">
                    A magnet is the fastest check you have. Aluminium is not magnetic. If a piece pulls
                    a magnet, it is steel, or it has steel screwed to it. Pull the steel parts off
                    before weighing, or the buyer will deduct for them.
                </p>
                <p className="mt-3 text-slate-600">
                    Aluminium is also light for its size and dull grey when scratched. Painted pieces
                    hide the metal underneath, so scratch a hidden edge if you are unsure. White, powdery
                    patches are normal on old aluminium left outside. They are surface corrosion and do
                    not mean the metal is worthless, but heavy dirt and coating lower the offer.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Keep it clean and separate</h2>
                <p className="mt-3 text-slate-600">
                    The most common mistake is mixing. Aluminium mixed with iron is paid as iron.
                    Aluminium with steel screws, rubber seals and plastic handles still attached is
                    graded lower, because the buyer pays for the non-metal weight too, or deducts for
                    it. This deduction is called katt.
                </p>
                <p className="mt-3 text-slate-600">
                    Keep aluminium dry. Wet pieces add water weight that no buyer pays for. Stack frames
                    and sheets neatly so they can be weighed and loaded without a long argument.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Before the weighing</h2>
                <p className="mt-3 text-slate-600">
                    Sort by form first: extrusions in one pile, cast in another, sheet in a third, cans
                    in a bag. Remove steel screws, hinges and handles where they come away easily.
                    Weigh the pile on your own scale first if you can, and ask the buyer to weigh in
                    front of you and show you the display.
                </p>
                <p className="mt-3 text-slate-600">
                    Bulk helps. A few cans on their own are barely worth the trip. Collect them in a
                    large bag over weeks and sell them with your next load of frames or utensils.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Are drinks cans worth selling?</strong> Yes, but only in bulk. One can
                    weighs a few grams. A large bag collected over weeks is a real sale.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Is foil worth selling?</strong> Clean foil in quantity is accepted by
                    most buyers. Foil with food stuck to it is usually refused, so keep it clean.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Does paint lower the rate?</strong> Yes, a little. Painted sheet is
                    graded below clean, bare sheet. The buyer has to deal with the coating, and that
                    cost comes out of the offer.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>How is aluminium different from steel for selling?</strong> Steel is
                    magnetic and heavy, aluminium is not magnetic and light. They are different metals
                    with different rates, so never mix them in one pile.
                </p>

                <SellScrapCta material="Aluminium" />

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

export default AluminiumRate
