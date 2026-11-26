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
                    &ldquo;Raddi wala near me&rdquo; is the most searched phrase on this site — it is how most people
                    in Lahore start when they have a pile of newspaper, plastic, iron or copper to sell. A raddi wala,
                    also called a kabari, is the buyer who collects household scrap. This guide explains how to find
                    one near you, what to ask before you sell, how weighing works, and how to compare offers so you
                    are paid fairly. This is an informational guide only: RaddiGo does not book pickups, does not list
                    phone numbers, and does not recommend specific buyers.
                </p>
                <RateCheckedStamp />

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How to find a kabari near you</h2>
                <p className="mt-3 text-slate-600">
                    The simplest way is the one most Lahoris already use: the mohalla kabari. Many neighbourhoods have
                    a kabari who passes through the streets calling out, or who is known to the area and comes when
                    called. If you do not know yours, ask your neighbours, your building&apos;s caretaker, or the
                    shopkeeper at the corner shop — word of mouth is how most people find a buyer, and a kabari
                    recommended by a neighbour is usually a safe place to start.
                </p>
                <p className="mt-3 text-slate-600">
                    If you would rather take your scrap to a buyer yourself, the scrap mandi areas are where many
                    buyers trade. Misri Shah, Badami Bagh and Bund Road are known scrap-market areas in Lahore, with
                    many buyers in one place — which makes it easy to compare two or three offers in one trip. Go in
                    the daytime, take your scrap sorted by material, and check the current rates on this site before
                    you go so you know what to expect.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What to ask before you sell</h2>
                <p className="mt-3 text-slate-600">
                    Ask the rate per kilogram for each material — before anything is weighed. Rates differ by material:
                    newspaper is Rs 80 per kg, plastic Rs 40, iron Rs 110, copper Rs 1800, cardboard Rs 30 and
                    electronics Rs 200. If a buyer quotes one rate for everything, ask them to break it down by
                    material, because a single blended rate almost always favours the buyer.
                </p>
                <p className="mt-3 text-slate-600">
                    Ask how the weighing works: will the scrap be weighed in front of you, and on what scale? Ask
                    whether there is any deduction — a katt — and what it is for. Some buyers deduct for wet or mixed
                    material, or for the weight of a sack; that should be stated before you agree, not after the
                    weighing. And ask whether the rate is for separated material or a mixed pile: separated material
                    always pays better, because a mixed pile is valued at the lowest rate in it.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">How weighing works</h2>
                <p className="mt-3 text-slate-600">
                    Weigh your scrap at home first if you can — a bathroom scale works for small loads, and counting
                    bundles works for paper. Knowing your own number before the buyer weighs means you can spot a
                    scale that reads low. Watch the scale when the buyer weighs, and ask for each material&apos;s
                    weight separately: copper on its own, iron on its own, paper on its own.
                </p>
                <p className="mt-3 text-slate-600">
                    Work out the total yourself before you agree: weight times rate, material by material. Twenty-five
                    kilograms of newspaper at Rs 80 per kg is Rs 2,000; three kilograms of copper at Rs 1800 per kg
                    is Rs 5,400. If the buyer&apos;s total does not match yours, ask them to show the working. A fair
                    buyer will not mind — and a buyer who will not show the working is telling you something.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Compare two offers for anything sizeable</h2>
                <p className="mt-3 text-slate-600">
                    For a small bag of newspaper, one offer is fine. For anything sizeable — a gate, a pile of copper,
                    a roomful of boxes — get a second offer. Even a short comparison shows whether the first offer was
                    fair, and it costs nothing but a little time. Compare both the rate and the weight, not just the
                    total: a buyer can quote a good rate and weigh low, or weigh honestly and quote a poor rate. The
                    total is what matters, and two totals are easier to compare than two promises.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">What to keep separate</h2>
                <p className="mt-3 text-slate-600">
                    Copper, iron, paper, plastic, cardboard and electronics each have their own rate, so keep each in
                    its own pile. Batteries and broken screens stay apart from general scrap — batteries are hazardous
                    and screens are sharp. Wet material stays apart from dry: wet paper and cardboard are valued
                    lower, and a wet pile mixed into a dry one drags the whole pile down. Sorting takes a few minutes
                    and is the easiest money in scrap selling: the same pile, sorted, is worth more than the same
                    pile, mixed.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Check the rates before you sell</h2>
                <p className="mt-3 text-slate-600">
                    Rates move with the market, so check the current rates before every sale — the same pile can be
                    worth a different amount from one month to the next. The rates on this site were last checked on
                    24 Nov 2026, and the full history is kept on the rate history page. If a buyer quotes a rate far
                    below the published one for clean, separated material, that is your signal to get a second offer.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>How often should I sell my scrap?</strong> Whenever you have enough sorted material to
                    be worth a trip — a small, frequent sale or one bigger sale, whichever suits you. There is no
                    rule; the rates are the same either way.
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
                    <strong>Does RaddiGo send a kabari to my home?</strong> No. RaddiGo is an informational site — it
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
