import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'
import SellScrapCta from '../components/SellScrapCta'

// Fair-price guide - written 30 Nov 2026.
// No rates are stated here beyond the six published ones, which are
// linked, not repeated as new claims. The page is a five-step checklist
// for getting a fair offer, plus the red flags that mean walk away.
// No invented facts, shops or numbers anywhere.
const FairScrapPrice: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">How to get a fair price for your scrap in Lahore</h1>
                <p className="mt-4 text-lg text-slate-600">A fair price is three things together: the right rate, the right weight, and an honest buyer. Get any one of them wrong and the sale is bad, even if the other two are right. The five steps below take ten minutes and protect the whole sale.</p>
                <p className="mt-3 text-lg text-slate-600">This is a checklist, not a promise. RaddiGo does not buy scrap and does not set any buyer&apos;s price. What it can do is show you the published rates and the steps that keep a sale honest.</p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">1. Know the rate before you call anyone</h2>
                <p className="mt-3 text-slate-600">
                    Check the published Lahore rates first. RaddiGo&apos;s live rates page lists the
                    rates from the last real check, with the date of the check shown on the page. A
                    buyer who quotes far below the published rate is either buying a different grade
                    or hoping you have not checked. Ask which grade the quote is for, and why it
                    differs from the published rate.
                </p>
                <p className="mt-3 text-slate-600">
                    Remember that the published rates are guide rates for separated household scrap.
                    Mixed piles, wet material and very small loads are offered less. That is normal.
                    What is not normal is a rate that changes once the buyer is at your door.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">2. Sort first, sell second</h2>
                <p className="mt-3 text-slate-600">
                    A mixed pile is always valued at the lowest rate in the pile. Paper mixed with
                    plastic, iron mixed with copper, aluminium mixed with steel: the buyer pays the
                    cheapest rate for the whole lot, or deducts for the sorting they have to do.
                </p>
                <p className="mt-3 text-slate-600">
                    Ten minutes of sorting before the buyer arrives is the easiest money in scrap
                    selling. Paper in one pile, cardboard in another, plastic separate, each metal
                    on its own. Keep the load dry. The sorting guide on this site shows a simple
                    system that takes minutes a week.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">3. Get two offers</h2>
                <p className="mt-3 text-slate-600">
                    One offer tells you nothing. Two offers tell you the market. Call a second buyer,
                    or ask the raddi wala who passes your street, and compare the two numbers for the
                    same load, weighed the same way. A small difference is normal. A large difference
                    means one of the two is not being straight with you.
                </p>
                <p className="mt-3 text-slate-600">
                    The WhatsApp button below connects you with a verified dealer, which is one offer.
                    A second offer from another buyer is still worth getting, especially for a large
                    load.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">4. Agree the rate and the weight, then weigh</h2>
                <p className="mt-3 text-slate-600">
                    Agree both numbers before the weighing starts: the rate per kilogram, and how
                    the weighing will happen. The load is weighed in front of you, on a scale you
                    can read, with the scale at zero first. Any deduction for mixed or wet material,
                    called katt, is explained before the sale, not after.
                </p>
                <p className="mt-3 text-slate-600">
                    Work out the total yourself first. Weight times rate is the amount you expect.
                    If the buyer&apos;s figure is far below yours, ask where the difference comes
                    from, and ask for a re-weigh. The weighing tips page on this site explains the
                    scale, the tare weight and the record to keep.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">5. Count the money on the spot</h2>
                <p className="mt-3 text-slate-600">
                    Count the cash before the buyer leaves, and check it against the total you worked
                    out. If the payment is by transfer, wait until it arrives before the load goes.
                    A receipt, even a handwritten one with the weight, the rate and the amount, is
                    worth having for a large sale. It settles any argument later.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Red flags: walk away when</h2>
                <p className="mt-3 text-slate-600">
                    Walk away when the rate drops after the load is already on the scale. Walk away
                    when the weighing happens where you cannot see it, or the buyer refuses to show
                    you the scale at zero. Walk away when the deduction is unexplained, or when it
                    grows between the quote and the payment.
                </p>
                <p className="mt-3 text-slate-600">
                    Walk away from pressure too. A buyer who says the offer is only good for the next
                    five minutes, or who starts loading before you have agreed the price, is not
                    giving you a fair sale. There are other buyers, and your scrap will still be
                    there tomorrow.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Frequently asked questions</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Is the published rate the rate I will actually get?</strong> It is the
                    guide rate for separated household scrap in Lahore, from the last real check.
                    Your offer can be lower for mixed, wet or very small loads, and it can be higher
                    for a large, well-sorted load. The published rate is the number to judge the
                    offer against.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Should I sell to the raddi wala or go to the mandi?</strong> For a small
                    household load, the raddi wala at your door is the practical choice. For a large
                    load, a trip to the mandi areas like Misri Shah or Badami Bagh can be worth it,
                    because bulk buyers pay for quantity. Compare the two offers first.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>What if I have already agreed and then the price changes?</strong> If
                    the price changes after you agreed it, you are free to stop the sale. An agreed
                    price is an agreed price. Do not let a load leave your house at a price you did
                    not accept.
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
                        to="/scrap-weighing-tips"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Scrap weighing tips
                    </NavLink>
                </div>
                <p className="mt-6 text-slate-600">
                    Also see: <NavLink to="/sort-scrap-at-home" className="font-semibold text-brand-green underline">Sort scrap at home →</NavLink>
                    {' '}and <NavLink to="/raddi-wala-near-me" className="font-semibold text-brand-green underline">Find a raddi wala near you →</NavLink>
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 30 Nov 2026</p>
            </main>
            <Footer />
        </div>
    )
}

export default FairScrapPrice
