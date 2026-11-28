import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ArticleJsonLd from '../components/ArticleJsonLd'
import LastUpdated from '../components/LastUpdated'

const MaterialsRecyclingExplained: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <ArticleJsonLd
                    headline="Paper, plastic, and metal recycling, explained"
                    description="Paper, plastic and metal recycling explained: what each material is, how it is recycled, and how to sort it."
                    url="https://www.raddigo.tech/materials-recycling-explained"
                />
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Paper, plastic, and metal recycling, explained</h1>
                <p className="mt-4 text-lg text-slate-600">
                    When you sell old newspapers, a plastic bottle, or a piece of iron, where does it actually go?
                    This guide follows three ordinary things from a Lahore home to their second life: a newspaper, a
                    plastic bottle, and a copper wire. Follow each one and you will understand why one material is
                    worth Rs. 1800/kg while another is worth Rs. 30/kg, and why your sorting decides which grade
                    each one lands in.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Follow a newspaper: fibres that get shorter every time</h2>
                <p className="mt-3 text-slate-600">
                    Paper is made of plant fibres, usually from wood. Your newspaper travels from the kabari to a
                    sorting yard, then to a paper mill. There it is mixed with water and pulped back into a slurry,
                    cleaned of ink and impurities, and pressed into new sheets. Each time this happens, the fibres
                    get a little shorter and weaker. That is why recycled paper is often used for packaging,
                    newspaper, and cardboard rather than fine writing paper, and why fresh fibre is mixed in to keep
                    the quality up.
                </p>
                <p className="mt-3 text-slate-600">
                    Now imagine the same newspaper after a night in the rain. Wet paper grows mould and loses fibre
                    strength. Food-stained paper contaminates the pulp. Laminated or plastic-coated paper cannot be
                    pulped cleanly at all. A tonne of clean office paper and a tonne of wet, mixed paper are not the
                    same raw material, even though both are paper, and the price reflects that. On this site,
                    newspaper is listed at Rs. 80/kg and cardboard at Rs. 30/kg. Newspaper is a cleaner, more
                    uniform fibre, while cardboard is bulkier and lower grade. That is why the two are priced
                    differently, and why keeping them dry is the first rule of selling paper.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Follow a plastic bottle: one name, many materials</h2>
                <p className="mt-3 text-slate-600">
                    Plastic is not one material but a family of them, each with its own chemistry. The bottle you
                    drink from, the bag you carry groceries in, the container your food comes in, and the hard
                    plastic of a broken chair are all different types. Your bottle is sorted by type first, because
                    different plastics melt at different temperatures and cannot simply be mixed together. After
                    sorting, it is washed, shredded into flakes, melted, and formed into pellets, the raw material
                    for new bottles, containers, fibres, and construction products.
                </p>
                <p className="mt-3 text-slate-600">
                    That first sorting step is the expensive one, and it is why mixed plastic is worth less than
                    sorted plastic. Clear, clean bottles are the easiest to identify and process. Thin films and
                    bags tangle in sorting machinery and are often handled separately or not at all. Dirty or
                    food-contaminated plastic needs extra washing. Plastic is listed on this site at Rs. 40/kg as a
                    general guide, a middle value that reflects both its abundance and the real cost of sorting and
                    cleaning it before it can be reused. Rinsing a bottle at home is a small job. It is also the
                    job that makes the bottle easy to recycle.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Follow a copper wire: the metal that never wears out</h2>
                <p className="mt-3 text-slate-600">
                    Metal is the star of recycling. Iron and steel can be melted and re-formed indefinitely without
                    losing their properties, and doing so uses far less energy than making new metal from ore. Copper
                    is similar. An old copper wire, melted down, becomes copper as good as new. This is why scrap
                    metal has a real, stable market. Mills and foundries buy it every day as a raw material, not as
                    waste.
                </p>
                <p className="mt-3 text-slate-600">
                    The value gap between metals comes from scarcity and usefulness. Iron is abundant and cheap to
                    produce, so scrap iron is listed at Rs. 110/kg on this site. Copper is scarcer, harder to mine,
                    and essential for wiring and electronics, so scrap copper is listed at Rs. 1800/kg. Electronics
                    sit in between at Rs. 200/kg as a general guide. An old phone contains small amounts of several
                    metals, including copper, but recovering them takes careful dismantling, and the devices also
                    contain parts that must be handled safely. That is why electronics should always be kept apart
                    from general scrap. They are not just another metal. They are a mixed product that needs its own
                    handling.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">The grade test: what the buyer sees in your pile</h2>
                <p className="mt-3 text-slate-600">
                    Recyclers do not buy paper or metal. They buy a grade, and the grade is decided by how clean and
                    separated the material is. The same kilogram can be worth very different amounts depending on its
                    condition.
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li><strong>Copper:</strong> bare, uncoated wire is the cleanest grade. It can go straight to melting. Wire still in its plastic coating, or copper mixed with brass fittings and other metals, has to be stripped and sorted first, so it is usually valued lower.</li>
                    <li><strong>Paper:</strong> dry, clean newspaper and office paper pulp cleanly. Wet paper loses fibre strength and can grow mould. Food-stained or laminated paper contaminates the pulp and is often refused. Dry paper and wet paper are not the same grade, even though both are paper.</li>
                    <li><strong>Iron:</strong> clean iron and steel go straight to the furnace. Heavily rusted iron, and iron mixed with plastic parts, rubber, or other waste, needs extra handling, so buyers usually discount it.</li>
                    <li><strong>Plastic:</strong> clear, clean, single-type bottles are the easiest grade to recycle. Thin films, bags, and dirty or food-contaminated plastic are harder to sort and wash, so they are usually valued lower than clean rigid plastic.</li>
                </ul>
                <p className="mt-3 text-slate-600">
                    The guide rates on this site are for clean, dry, separated material. Sorting at home is what
                    moves your material into the better grade, and that is the practical difference between a fair
                    offer and a low one.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Why your sorting helps the whole chain</h2>
                <p className="mt-3 text-slate-600">
                    Every step of recycling, pulping, shredding, melting, works better with clean, separated input.
                    Mixed waste costs more to sort, more of it is rejected, and more of it ends up buried or burned
                    instead of reused. A household that sorts paper, plastic, metal, and electronics into four groups
                    is doing the first, hardest step of recycling for free, and that is exactly why sorted scrap
                    earns a better offer. You are not just selling material. You are selling material that is ready
                    to use.
                </p>
                <p className="mt-3 text-slate-600">
                    The next time you put a newspaper in a bundle, rinse a bottle, or set a copper wire aside from
                    an iron nail, remember what happens next. The paper becomes a new box, the bottle becomes a
                    pellet for a new product, and the metal becomes, quite literally, new metal. Recycling is not a
                    slogan. It is a supply chain, and your home is its first step.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Further reading</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Paper_recycling" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Paper recycling — Wikipedia
                        </a>
                        {' '}— how old paper is pulped and made into new paper, and why fibres shorten each time.
                    </li>
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Plastic_recycling" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Plastic recycling — Wikipedia
                        </a>
                        {' '}— how different plastic types are sorted, washed, and reprocessed.
                    </li>
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Copper_recycling" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Copper recycling — Wikipedia
                        </a>
                        {' '}— why copper is recovered and reused, and how scrap copper is graded.
                    </li>
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Electronic_waste" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Electronic waste — Wikipedia
                        </a>
                        {' '}— what old electronics contain, and why they need separate handling.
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
                    <NavLink to="/recycling-guide" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Recycling guide →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default MaterialsRecyclingExplained
