import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ArticleJsonLd from '../components/ArticleJsonLd'
import LastUpdated from '../components/LastUpdated'

const HowScrapRatesWork: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <ArticleJsonLd
                    headline="How scrap rates work in Pakistan"
                    description="Why scrap rates change and how to judge an offer: market, material quality, and quantity."
                    url="https://www.raddigo.tech/how-scrap-rates-work"
                />
                <h1 className="text-3xl font-heading font-bold text-brand-dark">How scrap rates work in Pakistan</h1>
                <p className="mt-4 text-lg text-slate-600">
                    A scrap rate is a price per kilogram, and it is never a single fixed number. On this site the
                    guide rates are newspaper Rs. 80/kg, plastic Rs. 40/kg, iron Rs. 110/kg, electronics Rs. 200/kg,
                    copper Rs. 1800/kg, and cardboard Rs. 30/kg. Your total is the weight of each material
                    multiplied by its rate, added together. Three things complicate that simple sum: the material is
                    rarely pure, the weight is rarely exact, and the rate itself moves. This page explains each one,
                    so you can judge any offer you are given.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Part 1: Who actually sets the rate?</h2>
                <p className="mt-3 text-slate-600">
                    No single person sets a scrap rate. Scrap is a raw material for industry, and the price is set by
                    what the next buyer in the chain will pay. Paper mills buy old paper to make new paper. Steel
                    plants buy scrap iron to melt into new steel. Plastic recyclers buy old bottles to make pellets
                    for new products. When demand for those finished products rises, recyclers need more scrap, and
                    rates tend to rise. When demand falls, or when new raw material becomes cheaper, rates tend to
                    fall.
                </p>
                <p className="mt-3 text-slate-600">
                    Transport is part of the price too. Moving heavy scrap from a home to a sorting yard to a mill
                    costs money, and that cost sits inside every rate you are quoted. A buyer who has to travel
                    further, or handle a small load on its own, has less room to pay a high rate. That is normal.
                    It is not, on its own, a sign of a bad offer.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Part 2: Why copper is Rs. 1800 and cardboard is Rs. 30</h2>
                <p className="mt-3 text-slate-600">
                    The gap between copper and cardboard looks like a mistake. It is not. Copper is a scarce, valuable
                    metal with many industrial uses, and recovering it from old wiring and pipes saves a great deal of
                    mining and refining. Cardboard, by contrast, is plentiful and cheap to produce new. The price
                    reflects how much the recovered material is actually worth to the next buyer.
                </p>
                <p className="mt-3 text-slate-600">
                    The same logic explains the rest of the list. Iron sits at Rs. 110/kg because it is abundant and
                    cheap to produce, but still useful enough for mills to buy every day. Newspaper at Rs. 80/kg is a
                    cleaner, more uniform fibre than cardboard at Rs. 30/kg, so it pulps better and is worth more.
                    Electronics at Rs. 200/kg sit in between: an old phone holds small amounts of several metals,
                    including copper, but recovering them takes careful dismantling, and the device also holds parts
                    that must be handled safely. One kilogram is never just one kilogram. It is one kilogram of a
                    particular material, in a particular condition, with a particular next use.
                </p>
                <p className="mt-3 text-slate-600">
                    Per maund, the same rates read very differently. A maund is 40 kg, so newspaper works out to
                    Rs. 3,200 per maund, cardboard to Rs. 1,200, iron to Rs. 4,400, and copper to Rs. 72,000. That
                    is why a small bag of copper wire can be worth more than a whole room of cardboard boxes.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Part 3: The four things that change your own offer</h2>
                <p className="mt-3 text-slate-600">
                    Beyond the market rate, four things shape the offer for your particular pile. First, condition.
                    Dry, clean, separated material is easier to weigh and easier to recycle, so it is usually valued
                    higher. Second, quantity. A larger, well-sorted load is simpler for a buyer to handle than a
                    small mixed pile. Third, accuracy of weighing. Scrap is usually weighed on a scale, and the
                    weight of each material separately matters. If everything is weighed together as mixed, the buyer
                    will usually price it at the lowest-value material in the mix, or close to it. Fourth, your own
                    information. A seller who knows the per-kg rate and has worked out the total in advance is much
                    harder to underpay than a seller who has no number in mind.
                </p>
                <p className="mt-3 text-slate-600">
                    Here is a worked example. Suppose you have 10 kg of newspaper, 5 kg of plastic, and 4 kg of iron.
                    At the rates on this site, that is 10 × Rs. 80 = Rs. 800, plus 5 × Rs. 40 = Rs. 200, plus
                    4 × Rs. 110 = Rs. 440. Rs. 1,440 in total. This is an example only, not a promise. Your
                    buyer&apos;s offer may be higher or lower depending on condition, quantity, and the market on
                    the day. But having the number in your head before the buyer arrives changes the conversation
                    completely. You can ask why an offer differs, and you can compare it with another buyer&apos;s
                    offer on the same basis.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Part 4: Same material, different price, the grade problem</h2>
                <p className="mt-3 text-slate-600">
                    The rate on this site is for clean, dry, separated material. The same material in a worse
                    condition is usually valued lower, and the gap can be large. Three examples show why.
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li><strong>Clean copper vs mixed copper:</strong> bare, uncoated copper wire with nothing attached is the easiest copper to reuse, because it needs almost no preparation. Copper wire still in its plastic coating, or copper mixed with other metals and fittings, needs stripping and sorting first, so it is usually valued lower than clean copper, even though the metal inside is the same.</li>
                    <li><strong>Dry paper vs wet paper:</strong> dry newspaper keeps its fibre strength and can be pulped cleanly. Wet paper loses fibre strength, can grow mould, and is often refused or heavily discounted. A bundle that got rained on is not the same material as a dry bundle, even if it weighs more.</li>
                    <li><strong>Clean iron vs rusted or mixed iron:</strong> clean iron and steel are straightforward to melt down. Heavily rusted iron, and iron mixed with other waste, plastic parts, or non-metal fittings, needs extra handling and sorting, so buyers usually discount it. Keeping iron dry and apart from other waste protects its value.</li>
                </ul>
                <p className="mt-3 text-slate-600">
                    None of this changes the published guide rates. Those are the rates for the material in good,
                    separated condition. It explains why an offer for material in poor condition can be lower, and why
                    sorting and keeping material dry is the cheapest way to protect its value.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Part 5: Three traps to watch for</h2>
                <p className="mt-3 text-slate-600">
                    The most common trap is the mixed pile: everything weighed together at one low rate, even though
                    part of it, copper wiring for example, is worth far more. The second is wet material: paper and
                    cardboard gain weight when wet, which sounds like it would help the seller, but wet paper is
                    damaged paper, and buyers discount it heavily or refuse it. The third is the vague quote: &ldquo;I
                    will give you a good price for everything&rdquo; without naming a per-kg rate or showing a
                    weight. A fair offer names the rate, names the weight, and shows the total. If any of those
                    three is missing, ask for it before agreeing.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Part 6: How to use this site&apos;s rates</h2>
                <p className="mt-3 text-slate-600">
                    Treat the rates on this site as a starting point, not a guarantee. Check the rate for each
                    material you have, sort your scrap, weigh it if you can, work out the total, and then talk to a
                    buyer. If the offer is close to your calculation, it is probably fair. If it is far off, ask
                    why, and compare with another buyer before deciding. That is the whole point of publishing rates
                    openly: a seller who knows the number cannot easily be given a number that is far below it.
                </p>
                <p className="mt-3 text-slate-600">
                    One honest limitation: these are Lahore guide rates, last checked on 24 Nov 2026. Rates in
                    another city, or for material in poor condition, will differ. Use them as your starting number,
                    not as a price anyone is obliged to pay.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Further reading</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Scrap" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Scrap — Wikipedia
                        </a>
                        {' '}— what scrap metal is, how it is graded, and how it is recycled.
                    </li>
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Recycling" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Recycling — Wikipedia
                        </a>
                        {' '}— how recycling works in general, and why sorting matters.
                    </li>
                    <li>
                        <a href="https://www.lwmc.com.pk/" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Lahore Waste Management Company (LWMC)
                        </a>
                        {' '}— Lahore&apos;s official waste management company.
                    </li>
                </ul>

                <LastUpdated />

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        View live rates
                    </NavLink>
                    <NavLink to="/sort-scrap-at-home" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        How to sort scrap at home →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default HowScrapRatesWork
