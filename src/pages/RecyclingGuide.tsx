import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import ArticleJsonLd from '../components/ArticleJsonLd'

const sections = [
    {
        title: 'Your newspaper after the sale',
        body: 'Once you sell it, your newspaper goes to a sorting yard and then to a paper mill, where it is pulped with water, cleaned of ink, and pressed into new sheets. Dry, clean bundles pulp well. Wet or food-stained paper does not: it loses fibre strength, can grow mould, and is often refused or valued much lower.\n\nThat is why the first thing a buyer checks is whether your paper is dry. Flatten cardboard boxes, tie newspapers into bundles, and keep glossy or laminated paper apart from plain paper where you can. Newspaper is listed at Rs. 80/kg and cardboard at Rs. 30/kg on this site, so keep the two in separate bundles even though both are paper.',
    },
    {
        title: 'Your plastic bottle after the sale',
        body: 'Plastic is not one material. Bottles, containers, bags, and hard plastics are made from different types and are recycled differently, so the first job after the sale is sorting by type. Then comes washing, shredding into flakes, melting, and forming pellets for new products. Clear, clean bottles are the easiest to recycle.\n\nThin films and bags tangle in sorting machines and are often handled separately. Rinse containers, remove caps and labels where you can, and group similar plastics together. Plastic is listed at Rs. 40/kg on this site as a general guide, and clean single-type plastic is easier for a buyer to value than a bag of mixed, dirty plastic.',
    },
    {
        title: 'Your iron and copper after the sale',
        body: 'Metal is one of the most recyclable materials. It can be melted and reused many times without losing quality, and mills buy it every day as a raw material, not as waste. Your iron goes to a furnace and comes back as new steel. Your copper wire is melted down into copper as good as new.\n\nKeep iron and steel apart from copper, because copper is worth far more per kg and mixing them drags the value down. Iron is listed at Rs. 110/kg and copper at Rs. 1800/kg on this site.\n\nRemove non-metal parts where you can, such as plastic handles or rubber seals, and keep metal dry to slow rust. Handle sharp edges with gloves, and keep heavy pieces low so they cannot fall.',
    },
    {
        title: 'Your old phone after the sale',
        body: 'Old phones, chargers, cables, and appliances contain metals that can be recovered, but also parts that need careful handling. They are taken apart, not melted whole, and the metals inside are separated out.\n\nThat is why electronics are listed at Rs. 200/kg on this site as a general guide rather than at a metal rate: the value is in the small amounts of several metals, and recovering them takes careful dismantling.\n\nKeep electronics apart from general scrap, and keep batteries completely separate. Never puncture, crush, or burn a battery, and never open a device yourself. Broken screens and swollen batteries should be handled with extra care and kept away from children and heat.',
    },
    {
        title: 'Why the chain only works if you sort first',
        body: 'Every step after the sale works better with clean, separated input. Mixed waste costs more to sort, more of it is rejected, and more of it ends up discarded instead of reused. Sorting at home is the first step of the chain, and it is the step nobody else can do for you.\n\nStart with four containers or bags: paper and cardboard, plastic, metal, and electronics. Rinse food containers, let paper dry fully before bundling, and flatten boxes to save space. Weigh each group separately if you can. Mixed scrap is almost always valued lower than separated scrap, because the buyer has to do the sorting.',
    },
    {
        title: 'What a good sale looks like from the buyer’s side',
        body: 'A buyer who opens your bags wants to see four clean groups, each one easy to weigh and easy to pass on. When that is what they find, the conversation is short: rate per material, weight per material, total, done.\n\nWhen they find one mixed pile, the conversation is longer and the offer is lower, because the buyer is now paying for sorting work as well as material.\n\nWhen you sell, ask for the rate and weight of each material separately, and work out the total yourself before agreeing. A household that sorts at home helps recyclers recover more material, and usually gets a fairer offer, because the buyer can see exactly what is being sold instead of guessing at a mixed pile.',
    },
]

const RecyclingGuide: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <ArticleJsonLd
                    headline="Recycling guide: how to sort scrap at home"
                    description="How to sort scrap properly: paper, cardboard, plastic, metal and electronics recycling explained."
                    url="https://www.raddigo.tech/recycling-guide"
                />
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Recycling guide: how to sort scrap at home</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Sorting scrap at home is the single most useful thing a seller can do. But it helps to know why.
                    This guide follows each material after you sell it, from your home to the mill, the furnace, or
                    the dismantling bench, so you can see exactly what your sorting is for. Clean, separated
                    material is easier to weigh, easier to value, and easier to recycle.
                </p>

                <div className="mt-10 space-y-8">
                    {sections.map((section) => (
                        <section key={section.title}>
                            <h2 className="text-2xl font-bold text-brand-dark">{section.title}</h2>
                            <div className="mt-3 space-y-3">
                                {section.body.split('\n\n').map((para, j) => (
                                    <p key={j} className="text-slate-600">{para}</p>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                    <h2 className="text-xl font-bold text-brand-dark">Quick checklist before you sell</h2>
                    <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                        <li>Paper and cardboard: dry, clean, flattened or bundled.</li>
                        <li>Plastic: rinsed, grouped by type, caps removed where you can.</li>
                        <li>Metal: separated by type, dry, sharp edges handled with gloves.</li>
                        <li>Electronics and batteries: kept completely apart from other scrap.</li>
                        <li>Rates and weights: confirmed separately for each material, total worked out before agreeing.</li>
                    </ul>
                </div>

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
                        {' '}— how old paper is pulped and made into new paper.
                    </li>
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Plastic_recycling" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Plastic recycling — Wikipedia
                        </a>
                        {' '}— how different plastic types are sorted and reprocessed.
                    </li>
                    <li>
                        <a href="https://en.wikipedia.org/wiki/Scrap" target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-dark hover:text-brand-green">
                            Scrap — Wikipedia
                        </a>
                        {' '}— what scrap metal is, how it is graded, and how it is recycled.
                    </li>
                </ul>

                <p className="mt-10 text-sm text-slate-500">Last updated: 26 Nov 2026</p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Check current rates
                    </NavLink>
                    <NavLink to="/safety" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Safety tips →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default RecyclingGuide
