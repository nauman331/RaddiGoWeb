import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ArticleJsonLd from '../components/ArticleJsonLd'
import LastUpdated from '../components/LastUpdated'

const SortScrapAtHome: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <ArticleJsonLd
                    headline="How to sort scrap at home for better rates"
                    description="A simple home sorting system for paper, plastic, metal and electronics to get fair value."
                    url="https://www.raddigo.tech/sort-scrap-at-home"
                />
                <h1 className="text-3xl font-heading font-bold text-brand-dark">How to sort scrap at home for better rates</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Sorting scrap at home takes about ten minutes a week, and it is the most reliable way to get a
                    better offer when you sell. Buyers pay for material they can weigh, grade, and pass on quickly.
                    A mixed pile forces the buyer to do the sorting, and the buyer will charge for that work by
                    offering less. This guide is built around one habit: sort things the moment they become scrap,
                    not later. Later almost never comes.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">The ten-minute weekly habit</h2>
                <p className="mt-3 text-slate-600">
                    Pick one day a week and one corner of the house. Walk through it with four bags or boxes: one
                    for paper and cardboard, one for plastic, one for metal, and one for electronics and batteries.
                    Label them. Put them somewhere dry, a balcony corner, a store room, or under a staircase.
                </p>
                <p className="mt-3 text-slate-600">
                    The rule that makes the whole system work is simple. When something becomes scrap, it goes into
                    its container immediately. Not into a general pile to be sorted later. The mixed pile is exactly
                    what costs you money, and it grows faster than you expect. Ten minutes a week stops it from
                    forming at all.
                </p>
                <p className="mt-3 text-slate-600">
                    Keep the containers dry. Rain or a leaking tap can ruin a whole bag of paper in a day, and wet
                    paper loses most of its value. If your storage area gets damp, put paper and cardboard in a
                    plastic bag inside the container, or on a raised shelf. Plastic and metal tolerate damp better,
                    but dry storage is still better for all of them.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Paper first: it is the easiest to ruin</h2>
                <p className="mt-3 text-slate-600">
                    Newspapers, old books, notebooks, and office paper go together, but keep them dry and reasonably
                    clean. Food-stained paper, tissue, and greasy pizza boxes are not good recycling material. Keep
                    them out. Cardboard boxes should be flattened. Flat boxes stack neatly, take less space, and are
                    easier to weigh. Tie newspapers into bundles with string or tape so they do not scatter.
                </p>
                <p className="mt-3 text-slate-600">
                    On this site, newspaper is listed at Rs. 80/kg and cardboard at Rs. 30/kg. Two different
                    materials, two different rates. Keep them in separate bundles even though they share a container,
                    or the cardboard will drag the newspaper price down with it.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Plastic: rinse it, flatten it, split it</h2>
                <p className="mt-3 text-slate-600">
                    Rinse bottles and food containers before they go in the plastic container. A quick rinse is
                    enough. They do not need to be spotless. Remove caps where you can, and keep thin shopping bags
                    apart from rigid bottles and containers, because they are different types of plastic and are
                    handled differently. Squeeze bottles flat to save space.
                </p>
                <p className="mt-3 text-slate-600">
                    Plastic is listed on this site at Rs. 40/kg as a general guide, but clean, single-type plastic
                    is easier for a buyer to value than a bag of mixed, dirty plastic, and that difference shows up
                    in the offer. A bag of clear bottles is a known quantity. A bag of everything is a guess, and
                    guesses get low offers.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Metal: the one rule that pays for itself</h2>
                <p className="mt-3 text-slate-600">
                    Separate copper from iron. Always. This is the single most valuable sorting habit in this whole
                    guide. Iron is listed at Rs. 110/kg and copper at Rs. 1800/kg on this site. A gap that large
                    means mixing even a small amount of copper into an iron pile throws real money away. Old wiring,
                    copper pipes, and brass fittings go in their own bag, away from iron nails, steel stands, and
                    tin cans.
                </p>
                <p className="mt-3 text-slate-600">
                    Remove plastic handles, rubber seals, and other non-metal parts where you can. Wear gloves. Scrap
                    metal has sharp edges, and rusted pieces can cut. Keep heavy metal low in the container so
                    nothing falls on a foot or a hand.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Electronics and batteries: a bag of their own</h2>
                <p className="mt-3 text-slate-600">
                    Old chargers, cables, phones, and small appliances go in the electronics container. Never in the
                    general scrap pile, and never with batteries mixed in loosely. Batteries deserve their own small
                    bag or box. Do not puncture, crush, or burn them. Do not open devices to remove a battery
                    yourself if you are unsure how. Keep damaged or swollen batteries away from heat and children.
                </p>
                <p className="mt-3 text-slate-600">
                    Electronics are listed at Rs. 200/kg on this site as a general guide, but their real value
                    depends on the metals inside. That is another reason to keep them separate rather than letting
                    them vanish into a mixed load, where they are worth nothing extra at all.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">The day the buyer comes: three checks</h2>
                <p className="mt-3 text-slate-600">
                    When a container is full, do three things. First, check the rate for each material on the live
                    rates page. Second, weigh each material separately if you have a scale. Even a bathroom scale
                    gives a useful rough figure. Third, work out the total yourself: weight times rate, material by
                    material.
                </p>
                <p className="mt-3 text-slate-600">
                    When the buyer weighs the pile, watch the scale, ask for the rate and weight of each material
                    separately, and compare with your own numbers before agreeing. If an offer is far below your
                    calculation, ask why. And remember you can always compare with another buyer.
                </p>
                <p className="mt-3 text-slate-600">
                    Sorting is not glamorous work, but it is honest work, and it pays. A household that sorts
                    consistently will, over a year, earn noticeably more from the same scrap than a household that
                    throws everything into one pile. Not because the scrap is different, but because the buyer can
                    see exactly what is being sold.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Further reading</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Recycling" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Recycling — Wikipedia
                        </a>
                        {' '}— how recycling works in general, and why sorting matters.
                    </li>
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Paper_recycling" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Paper recycling — Wikipedia
                        </a>
                        {' '}— why dry, clean paper recycles better than wet or stained paper.
                    </li>
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Plastic_recycling" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Plastic recycling — Wikipedia
                        </a>
                        {' '}— how different plastic types are sorted and reprocessed.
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
                    <NavLink to="/materials-recycling-explained" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Paper, plastic and metal recycling, explained →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default SortScrapAtHome
