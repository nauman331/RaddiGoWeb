import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import CalculatorWidget from '../components/CalculatorWidget'

const Calculator: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Scrap value calculator</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Work out what your scrap is worth before you talk to a buyer. Enter the weight of each material
                    in kilograms. The calculator multiplies each weight by its per-kg rate and adds the totals.
                </p>
                <p className="mt-4 text-lg text-slate-600">
                    That total is your number for the sale. Write it down before the buyer arrives, and compare their
                    offer with it. If the two figures are far apart, ask why.
                </p>

                <div className="mt-10">
                    <CalculatorWidget />
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">The rates used here</h2>
                <p className="mt-3 text-slate-600">
                    Newspaper Rs. 80/kg, Plastic Rs. 40/kg, Iron Rs. 110/kg, Electronics Rs. 200/kg, Copper
                    Rs. 1800/kg, Cardboard Rs. 30/kg. These are the same rates shown on the live rates page. If a rate
                    on this site changes, the calculator changes with it, and the change is logged on the{' '}
                    <NavLink to="/rate-history" className="font-semibold text-brand-dark hover:text-brand-green">
                        rate history page
                    </NavLink>
                    .
                </p>
                <p className="mt-3 text-slate-600">
                    A quick check: 10 kg of newspaper at Rs. 80/kg is Rs. 800. 5 kg of plastic at Rs. 40/kg is
                    Rs. 200. Together that is Rs. 1,000. Try the same two numbers in the calculator above and you
                    will get the same answer.
                </p>
                <p className="mt-3 text-slate-600">
                    One maund is 40 kg. If your buyer quotes per maund, switch the calculator to maunds: 1 maund
                    of iron is Rs. 4,400 and 1 maund of copper is Rs. 72,000.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How to use the total</h2>
                <p className="mt-3 text-slate-600">
                    Weigh each material on its own first. Mixed scrap is usually valued lower than separated
                    material, so the calculator only gives a fair figure when each material is entered separately.
                </p>
                <p className="mt-3 text-slate-600">
                    Then compare the calculated total with the offer you are given. If the offer is close to your
                    calculation, it is probably fair. If it is far off, ask the buyer why, and compare with another
                    buyer before you decide. The calculator is a starting point for that conversation, not a price
                    any buyer has agreed to pay.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What the calculator cannot do</h2>
                <p className="mt-3 text-slate-600">
                    The calculator does not know the condition of your material. Wet paper, damp cardboard, rusted
                    iron, and mixed copper are usually valued lower than clean, dry, separated material, and the
                    calculator cannot adjust for that. It works out the total at the published guide rates.
                </p>
                <p className="mt-3 text-slate-600">
                    It also cannot know the market on the day you sell, and it cannot check the weighing for you.
                    That is why the total is an estimate. Confirm the rate and the weight with your buyer before you
                    agree to sell, and stand by the scale while the weighing happens.
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 26 Nov 2026</p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        View live rates
                    </NavLink>
                    <NavLink to="/sell-scrap" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        How to sell scrap →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Calculator
