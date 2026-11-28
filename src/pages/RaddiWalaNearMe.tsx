import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import RateCheckedStamp from '../components/RateCheckedStamp'

const RaddiWalaNearMe: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Raddi wala near me in Lahore – find a kabari</h1>
                <p className="mt-4 text-lg text-slate-600">
                    The short answer: your nearest kabari is usually the one your neighbours already use. Ask around
                    your street first. A mohalla kabari who passes through the area, or one a neighbour recommends, is
                    the fastest way to sell a household pile of scrap in Lahore. This guide shows how to find one, what
                    to ask before you sell, how the weighing should work, and when a second offer is worth your time.
                    This is an informational guide only: RaddiGo does not book pickups, does not list phone numbers,
                    and does not recommend specific buyers.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Start with your own street</h2>
                <p className="mt-3 text-slate-600">
                    Before you search anywhere else, ask the people closest to you. Your neighbours, your
                    building&apos;s caretaker, or the shopkeeper at the corner shop will usually know the kabari who
                    works your area. Many kabaris pass through the same streets on a regular round, calling out as they
                    go. One recommendation from a neighbour who has sold to the same person more than once is worth
                    more than any listing. It tells you the buyer shows up, pays on the spot, and does not argue about
                    the scale.
                </p>
                <p className="mt-3 text-slate-600">
                    If no one nearby can point you to a buyer, look for the signs of a working trade instead. A small
                    shop with sorted piles outside, a cart loaded with newspaper bundles, a yard with stacked iron.
                    These are buyers who trade every day. Walk in during the daytime, with your scrap already sorted,
                    and ask for the rate per kilogram before anything is weighed.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">One trip, three offers: the mandi option</h2>
                <p className="mt-3 text-slate-600">
                    If you would rather take your scrap to the buyers yourself, the scrap mandi areas put many buyers
                    in one place. Misri Shah, Badami Bagh and Bund Road are known scrap-market areas in Lahore. That
                    matters because it lets you compare two or three offers in a single trip, without chasing buyers
                    around the city.
                </p>
                <p className="mt-3 text-slate-600">
                    Go in the daytime. Take your scrap sorted by material, in separate bags. Check the current rates
                    on this site before you leave, and write them on a piece of paper to carry with you. A mandi
                    buyer may prefer larger, sorted loads, so this trip suits a bigger pile better than a single bag
                    of newspaper. For a small load, the mohalla kabari is usually the simpler choice.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Five questions to ask before anything is weighed</h2>
                <p className="mt-3 text-slate-600">
                    Ask these before the scale comes out, not after. A fair buyer answers all five without hesitation.
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li><strong>What is the rate per kilogram for each material?</strong> Newspaper is Rs 80 per kg, plastic Rs 40, iron Rs 110, copper Rs 1800, cardboard Rs 30 and electronics Rs 200. If a buyer quotes one rate for everything, ask for a breakdown by material. A single blended rate almost always favours the buyer.</li>
                    <li><strong>Will the scrap be weighed in front of me?</strong> The answer should be yes, on a scale you can see. If the weighing happens out of sight, walk away.</li>
                    <li><strong>Is there a katt, a deduction?</strong> Some buyers deduct for wet or mixed material, or for the weight of a sack. That must be stated before you agree, not after the weighing.</li>
                    <li><strong>Is this rate for separated material or a mixed pile?</strong> Separated material always pays better. A mixed pile is valued at the lowest rate in it, so sort first and ask the question second.</li>
                    <li><strong>How and when will I be paid?</strong> Confirm the payment terms before you hand anything over.</li>
                </ul>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Watch the scale, do the maths yourself</h2>
                <p className="mt-3 text-slate-600">
                    Weigh your scrap at home first if you can. A bathroom scale works for small loads. Counting
                    newspaper bundles works for paper. Knowing your own number before the buyer weighs means you can
                    spot a scale that reads low. Then watch the scale while the buyer weighs, and ask for each
                    material&apos;s weight separately. Copper on its own. Iron on its own. Paper on its own.
                </p>
                <p className="mt-3 text-slate-600">
                    Work out the total yourself before you agree: weight times rate, material by material.
                    Twenty-five kilograms of newspaper at Rs 80 per kg is Rs 2,000. Three kilograms of copper at
                    Rs 1800 per kg is Rs 5,400. If the buyer&apos;s total does not match yours, ask them to show
                    the working. A fair buyer will not mind. A buyer who will not show the working is telling you
                    something.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">When a second offer is worth it</h2>
                <p className="mt-3 text-slate-600">
                    For a small bag of newspaper, one offer is fine. The money at stake is small and the time is not
                    worth it. For anything sizeable, a gate, a pile of copper, a roomful of boxes, get a second
                    offer. Even a short comparison shows whether the first offer was fair, and it costs nothing but a
                    little time.
                </p>
                <p className="mt-3 text-slate-600">
                    Compare both the rate and the weight, not just the total. A buyer can quote a good rate and weigh
                    low, or weigh honestly and quote a poor rate. The total is what matters, and two totals are
                    easier to compare than two promises.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Sort before you call anyone</h2>
                <p className="mt-3 text-slate-600">
                    Copper, iron, paper, plastic, cardboard and electronics each have their own rate, so keep each in
                    its own pile. Batteries and broken screens stay apart from general scrap. Batteries are
                    hazardous and screens are sharp. Wet material stays apart from dry. Wet paper and cardboard are
                    valued lower, and a wet pile mixed into a dry one drags the whole pile down. Sorting takes a few
                    minutes and is the easiest money in scrap selling. The same pile, sorted, is worth more than the
                    same pile, mixed.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Check the rates before you sell</h2>
                <p className="mt-3 text-slate-600">
                    Rates move with the market, so check the current rates before every sale. The same pile can be
                    worth a different amount from one month to the next. The rates on this site were last checked on
                    24 Nov 2026, and the full history is kept on the rate history page. If a buyer quotes a rate far
                    below the published one for clean, separated material, that is your signal to get a second offer.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>How often should I sell my scrap?</strong> Whenever you have enough sorted material to
                    be worth a trip. A small, frequent sale or one bigger sale, whichever suits you. There is no
                    rule. The rates are the same either way.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Is there a minimum quantity?</strong> Ask the buyer. Small loads are usually accepted by
                    a mohalla kabari, while a mandi buyer may prefer larger, sorted loads.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Can I use the Lahore rates in another city?</strong> Only as a rough guide. Prices vary
                    by place as well as by material, so confirm the rate with a buyer in your own city before you sell.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Does RaddiGo send a kabari to my home?</strong> No. RaddiGo is an informational site. It
                    publishes rates and guides, and does not book pickups or arrange collections.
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

                <p className="mt-10 text-sm text-slate-500">Last updated: 26 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default RaddiWalaNearMe
