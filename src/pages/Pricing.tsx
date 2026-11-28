import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import RateCheckedStamp from '../components/RateCheckedStamp'
import LastUpdated from '../components/LastUpdated'

const Pricing: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Scrap pricing, explained</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Scrap has no fixed price. It has a rate per kilo, a weight, and a condition, and the three
                    together decide what you get. This page shows how that works, with the numbers worked out in
                    full, so you can check any offer against your own maths.
                </p>
                <p className="mt-4 text-lg text-slate-600">
                    RaddiGo does not sell a pickup service and does not set the price any buyer pays you. The rates
                    here are a public guide, so you can judge an offer before you accept it.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">The rates on this site</h2>
                <p className="mt-3 text-slate-600">
                    Newspaper Rs. 80/kg, Plastic Rs. 40/kg, Iron Rs. 110/kg, Electronics Rs. 200/kg, Copper Rs. 1800/kg,
                    Cardboard Rs. 30/kg. Each rate is shown per kilogram, for that material on its own. Mixed scrap is
                    usually valued differently, and often lower, than separated material.
                </p>
                <p className="mt-3 text-slate-600">
                    Buyers who deal in larger amounts sometimes talk in maunds instead of kilos. A maund is 40 kg, so
                    the per-maund figure is the per-kg rate times 40. Iron at Rs. 110/kg is Rs. 4,400 per maund.
                    Copper at Rs. 1800/kg is Rs. 72,000 per maund. Newspaper at Rs. 80/kg is Rs. 3,200 per maund.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How to work out a total</h2>
                <p className="mt-3 text-slate-600">
                    Multiply the weight of each material by its per-kg rate, and add the materials together. For
                    example, 10 kg of newspaper at Rs. 80/kg is Rs. 800, and 5 kg of plastic at Rs. 40/kg is Rs. 200.
                </p>
                <p className="mt-3 text-slate-600">
                    That is Rs. 1,000 for the two together, before any adjustment the buyer makes for condition or
                    quantity. This is an example only. Actual offers vary.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What moves a price up or down</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li><strong>Condition:</strong> dry, clean, sorted material is usually easier to value than wet or mixed material. Wet paper weighs more but is worth less per kilo.</li>
                    <li><strong>Material:</strong> copper and electronics are worth far more per kg than cardboard or plastic. A small amount of copper can outweigh a large pile of cardboard.</li>
                    <li><strong>Quantity:</strong> larger, well-sorted loads can be simpler for a buyer to handle. A single sorted load is easier to price than five small mixed bags.</li>
                    <li><strong>Market:</strong> scrap prices move with demand for recycled material, so rates change over time. A rate checked last month is not a rate for today.</li>
                </ul>

                <div className="mt-10 rounded-2xl border border-amber-200 bg-amber-50 p-6">
                    <h2 className="text-xl font-bold text-brand-dark">Not a guaranteed price</h2>
                    <p className="mt-2 text-slate-700">
                        The rates on this site are indicative. A buyer may offer more or less depending on the material,
                        its condition, the quantity, and the market on the day. Always confirm the rate, the weight, and
                        the material type with your buyer before selling. If the offer is far from your own calculation,
                        ask the buyer to explain the difference before you agree.
                    </p>
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Why copper is worth so much more</h2>
                <p className="mt-3 text-slate-600">
                    Copper stands out because it is in steady demand for electrical work. Wiring, motors, and fittings
                    all use it. And it is rarely found in large amounts in household scrap. A few kilograms of copper
                    can be worth more than a large pile of cardboard.
                </p>
                <p className="mt-3 text-slate-600">
                    That is why it pays to keep copper separate and to confirm its weight carefully. One kilo of copper
                    mixed into iron is priced as iron. Kept apart, it is priced as copper. The same logic applies in
                    reverse: cardboard is bulky and light, and it is easy to collect in large amounts, so its per-kg
                    value is low. The rate for each material reflects what it is used for after recycling, and how much
                    of it is around.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Why the same material can get different offers</h2>
                <p className="mt-3 text-slate-600">
                    The same kilogram of iron or paper can be offered different amounts on different days, and that is
                    normal. Condition matters most: dry, clean, separated material is easier to value than wet or mixed
                    material.
                </p>
                <p className="mt-3 text-slate-600">
                    Quantity matters too. A larger, well-sorted load is simpler for a buyer to handle. The buyer matters
                    as well. Different buyers have different costs and different needs. And the market moves: when
                    demand for recycled material rises or falls, the rates follow. None of this means the rate on this
                    site is wrong. It is a guide, and the actual offer depends on the material in front of the buyer.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">More worked examples</h2>
                <p className="mt-3 text-slate-600">
                    Here are two more examples, worked out from the rates on this site. 15 kg of iron at Rs. 110/kg
                    comes to Rs. 1,650. 4 kg of electronics at Rs. 200/kg comes to Rs. 800. That is Rs. 2,450 for the
                    two together.
                </p>
                <p className="mt-3 text-slate-600">
                    And 20 kg of cardboard at Rs. 30/kg comes to Rs. 600, which shows why cardboard needs a large
                    quantity to add up. Twenty kilos of cardboard is a big pile for Rs. 600, while 4 kg of electronics
                    is a small box for Rs. 800. In every case, weigh each material on its own first, then multiply by
                    its rate. These are examples only; actual offers vary with condition, quantity, and the market on
                    the day. To work out your own load instead of reading examples, use the{' '}
                    <NavLink to="/calculator" className="font-semibold text-brand-dark hover:text-brand-green">
                        scrap value calculator
                    </NavLink>
                    .
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Why is cardboard so cheap?</strong> Cardboard is light and bulky, and it is collected in
                    very large amounts, so its value per kilogram is low. Flattening boxes and keeping them dry still
                    helps, because damp cardboard is harder to reuse.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Does cleaning really change the price?</strong> Yes, in a practical way. Dry, clean,
                    separated material is easier for a buyer to value than wet or mixed material, so it is usually
                    offered more. Sorting costs you a few minutes and it is the cheapest way to raise the value of a pile.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Should I wait for a better rate?</strong> Rates move with the market, and nobody can
                    promise which way they will go. If you need to sell, compare offers on the day rather than waiting
                    for a rate that may not come.
                </p>

                <LastUpdated />

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/calculator"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Try the calculator
                    </NavLink>
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        View live rates
                    </NavLink>
                    <NavLink to="/recycling-guide" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Sorting guide →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Pricing
