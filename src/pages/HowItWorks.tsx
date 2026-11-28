import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const steps = [
    {
        title: '1. Morning: check the rate, look at the pile',
        text: 'It starts with a pile. Old newspapers from the last few months, a few plastic bottles, an iron stand that finally gave up. Before anyone is called, look up the per-kg rate for each material on the live rates page. Newspaper Rs. 80/kg, plastic Rs. 40/kg, iron Rs. 110/kg, copper Rs. 1800/kg, cardboard Rs. 30/kg, electronics Rs. 200/kg. Write the numbers down. That piece of paper is the whole plan.',
    },
    {
        title: '2. Midday: sort it, weigh it, do the maths',
        text: 'Paper in one pile, kept dry. Plastic in another, bottles squeezed flat. Iron apart from copper, always, because one kilogram of copper is worth more than sixteen of iron. Electronics and batteries set aside on their own. Then weigh each pile separately, even on a bathroom scale, and work out the total: weight times rate, material by material. Now you know what the pile is worth before any buyer sees it.',
    },
    {
        title: '3. Afternoon: two offers, one decision',
        text: 'Talk to a buyer, or take the pile to a mandi area such as Misri Shah, Badami Bagh or Bund Road, where several buyers trade in one place. Ask for the rate and the weight of each material separately. Watch the scale. Compare the total with your own number. If it is close, it is probably fair. If it is far off, ask why, and get a second offer before you agree. Then the pile is gone, the money is in hand, and the house is a little emptier.',
    },
]

const HowItWorks: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">How selling scrap works</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Selling scrap in Lahore is a one-day job, and it follows the same path every time: check the
                    rate, sort the pile, weigh it, compare offers, then sell. This page walks through one sale from
                    morning to afternoon, so you can see each step before you do it yourself. RaddiGo does not offer
                    pickup booking or payments. This site publishes rates and guides so you can sell with a clear
                    picture of what your scrap is worth.
                </p>

                <div className="mt-10 space-y-6">
                    {steps.map((step) => (
                        <div key={step.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-brand-dark">{step.title}</h2>
                            <p className="mt-2 text-slate-600">{step.text}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
                    <h2 className="text-xl font-bold text-brand-dark">Before you accept an offer</h2>
                    <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                        <li>Ask which rate applies to each material separately — mixed scrap is often valued lower.</li>
                        <li>Check the weight and the rate together, and work out the total yourself before agreeing.</li>
                        <li>Keep batteries and electronics separate from general scrap, and handle broken glass and sharp metal with care.</li>
                        <li>Payment terms are between you and your buyer; confirm them before handing over the material.</li>
                    </ul>
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">The sorting hour, in five moves</h2>
                <p className="mt-3 text-slate-600">
                    Sorting is easier if you do it in small steps. First, put everything in one place and look at what
                    you have. Second, make a pile for paper and cardboard, and keep it dry. Wet paper loses value
                    quickly. Third, make a pile for plastic, and group it by type where you can. Fourth, put metal in
                    its own pile, away from everything else, with copper kept apart from iron. Fifth, set electronics
                    and batteries aside on their own, and never open them. Once each pile is separate, weigh them one
                    at a time. A sorted load is simpler for a buyer to value, and you can see exactly what each
                    material is worth.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What to do with tricky items</h2>
                <p className="mt-3 text-slate-600">
                    Some items need extra care. Batteries should be kept apart from general scrap and never punctured,
                    crushed, or burned. A damaged battery can leak or catch fire. Broken screens and sharp metal
                    should be handled with gloves and kept in a sturdy container. Wet paper and damp cardboard are hard
                    to reuse, so keep them out of the dry piles. Mixed items, like a box with metal parts still
                    attached, should be separated where you can, because a mixed item is usually valued lower than its
                    parts would be on their own. If you are unsure about an item, set it aside and ask a local
                    recycling point.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How to compare two offers fairly</h2>
                <p className="mt-3 text-slate-600">
                    Two offers can only be compared if they are for the same thing. Make sure both buyers are pricing
                    the same materials, in the same condition, at the same weights. Ask each one for the per-kg rate
                    for every material separately, and work out the total yourself. If one offer is much lower, ask
                    why. The answer is often the condition of the material or the way it was weighed. A fair
                    comparison takes a few minutes, and it is the simplest way to know whether an offer is reasonable.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>What if I only have a small amount?</strong> A small amount is still worth selling,
                    especially copper or electronics. Check the rate, weigh it, and compare offers the same way.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>What if my scrap is mixed?</strong> Mixed scrap is usually valued lower than separated
                    material. Sort what you can. Even separating paper from metal helps.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Do I need to clean everything?</strong> You do not need to wash scrap, but dry and
                    reasonably clean material is easier to value. Shake off loose dirt and keep paper dry.
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        See current scrap rates
                    </NavLink>
                    <NavLink to="/recycling-guide" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        How to sort scrap →
                    </NavLink>
                </div>

                <p className="mt-8 text-sm text-slate-500">
                    Rates shown on this site are indicative and change with the market. Always confirm the rate with your
                    buyer before selling.
                </p>
            </main>
            <Footer />
        </div>
    )
}

export default HowItWorks
