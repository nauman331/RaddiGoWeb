import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import SellScrapCta from '../components/SellScrapCta'

// Weighing guide - written 30 Nov 2026.
// No rates are stated here: the rate is only half the deal. The other
// half is the weight, and this page is about making sure the weight is
// fair. No invented figures anywhere: no katt percentage is claimed,
// because the deduction varies by buyer, material and load.
const WeighingTips: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Scrap weighing tips: make sure the weight is fair</h1>
                <p className="mt-4 text-lg text-slate-600">The rate is only half the deal. The other half is the weight. A good rate on a wrong weight is still a bad sale. These tips come from how weighing actually happens at the door and at the mandi, and they cost you nothing except a few minutes of attention.</p>
                <p className="mt-3 text-lg text-slate-600">The short version: weigh in front of you, read the scale yourself, understand katt before you agree to it, and keep your own record. Each point below explains how.</p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Always weigh in front of you</h2>
                <p className="mt-3 text-slate-600">
                    Never let your scrap be weighed somewhere you cannot see it. The weighing should
                    happen in front of you, on a scale you can read. If the buyer wants to take the
                    load away to weigh it, say no, or go with it. A weight you did not see is a
                    weight you cannot trust.
                </p>
                <p className="mt-3 text-slate-600">
                    The same rule applies at the mandi. Areas like Misri Shah and Badami Bagh weigh
                    large loads on platform scales. Stand where you can see the display while your
                    load is on the scale.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Read the scale yourself</h2>
                <p className="mt-3 text-slate-600">
                    There are two kinds of scale you will meet. A digital scale shows the weight as a
                    number. A spring scale, the hanging kind, shows it on a dial. Both can be honest
                    and both can be wrong, so check the same things on either one.
                </p>
                <p className="mt-3 text-slate-600">
                    First, look at the scale with nothing on it. A digital scale should read zero. A
                    spring scale needle should sit on zero too. If it does not, ask the buyer to reset
                    it before your load goes on. Second, watch the number settle before you accept it.
                    A needle that is still swinging, or a digital display that is still changing, is
                    not a final weight.
                </p>
                <p className="mt-3 text-slate-600">
                    If you can, weigh the pile on your own scale first, even a bathroom scale for a
                    small bag. Your own number does not have to match the buyer&apos;s exactly, but it
                    tells you at once if something is badly wrong.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Katt: the deduction you should understand</h2>
                <p className="mt-3 text-slate-600">
                    Katt is the deduction a buyer makes for the part of your load that is not the
                    material being bought. Wet newspaper, mud on iron, plastic mixed into paper, wood
                    screwed to metal: the buyer does not pay for those, so the weight is reduced
                    before the rate is applied.
                </p>
                <p className="mt-3 text-slate-600">
                    Katt is normal, but it must be explained. Before you agree to the sale, ask two
                    questions: how much is being deducted, and why. A buyer who can point at the wet
                    paper or the mixed load and explain the deduction is usually being fair. A buyer
                    who deducts without explaining, or who changes the deduction after the weighing,
                    is a buyer to walk away from.
                </p>
                <p className="mt-3 text-slate-600">
                    You can cut katt down yourself. Keep paper and cardboard dry. Clean the worst mud
                    off iron. Sort properly so each pile is one material. The less non-material in
                    your load, the less there is to deduct.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Tare weight: what the bag and the box weigh</h2>
                <p className="mt-3 text-slate-600">
                    Tare weight is the weight of the container: the sack, the box or the drum your
                    scrap is in. An honest weighing either weighs the container separately first and
                    subtracts it, or empties the scrap onto the scale on its own. If your scrap is
                    weighed inside a heavy sack and nothing is subtracted, you are being paid for
                    less scrap than you brought.
                </p>
                <p className="mt-3 text-slate-600">
                    For small loads, tip the scrap out of the bag onto the scale. For large loads,
                    ask the buyer to weigh the empty container first and show you the number.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Keep your own record</h2>
                <p className="mt-3 text-slate-600">
                    Before the buyer arrives, write down what you have: the material, your own
                    weight, and the rate you checked. After the weighing, write down the buyer&apos;s
                    weight, the rate agreed and the amount paid. A notebook or a note on your phone
                    is enough.
                </p>
                <p className="mt-3 text-slate-600">
                    A record does two things. It lets you compare buyers over time, so you learn who
                    weighs fairly and who does not. And it settles arguments on the spot, because
                    you are working from numbers you wrote down yourself, not from memory.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">When the weight looks wrong</h2>
                <p className="mt-3 text-slate-600">
                    If the buyer&apos;s weight is far below your own, ask for a re-weigh. Ask to see
                    the scale at zero first, then watch the load go on. If the buyer refuses, or the
                    number changes between two weighings of the same load, stop the sale. There are
                    other buyers, and a sale made in a hurry at a wrong weight is money you will not
                    get back.
                </p>
                <p className="mt-3 text-slate-600">
                    The same applies to the rate. Agree the rate and the weight before the weighing
                    starts, not after. A rate that drops once the load is on the scale is not an
                    honest offer.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Is katt always a cheat?</strong> No. Katt is a real deduction for
                    non-material weight in your load, and honest buyers explain it. It becomes a
                    problem only when it is unexplained, or when it grows after the weighing.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Should I buy my own scale?</strong> A cheap bathroom scale is enough for
                    small bags, and it pays for itself the first time it catches a wrong weight. For
                    large loads, your record and your eyes on the buyer&apos;s scale matter more.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>What if two buyers give different weights for the same load?</strong>
                    Believe the one who weighed in front of you, showed you the scale at zero, and
                    explained every deduction. Then sell to that buyer next time too.
                </p>

                <SellScrapCta />

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        See all Lahore rates
                    </NavLink>
                    <NavLink
                        to="/fair-scrap-price"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Get a fair price for scrap
                    </NavLink>
                </div>
                <p className="mt-6 text-slate-600">
                    Also see: <NavLink to="/how-scrap-rates-work" className="font-semibold text-brand-green underline">How scrap rates work in Lahore →</NavLink>
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 30 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default WeighingTips
