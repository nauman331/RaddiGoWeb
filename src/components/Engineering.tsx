import React from 'react'
import map from '../assets/map.jpeg'

const Engineering: React.FC = () => {
    return (
        <section className="relative overflow-hidden bg-slate-900 px-6 py-20 text-white" aria-labelledby="engineering-heading">
            <div
                className="absolute inset-0 opacity-10"
                style={{ backgroundImage: 'radial-gradient(#00A859 1px, transparent 1px)', backgroundSize: '30px 30px' }}
                aria-hidden="true"
            />

            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                    <p className="mb-2 font-bold uppercase tracking-[0.2em] text-brand-green">Why rates differ</p>
                    <h2 id="engineering-heading" className="mb-6 text-3xl font-heading font-bold lg:text-4xl">
                        Same scrap, different offer: here is why
                    </h2>
                    <p className="mb-6 text-lg text-slate-400">
                        A neighbour sells the same newspapers as you and gets a different amount. That is normal, and
                        it is usually not a trick. The buyer is looking at condition, weight, and the market that week.
                    </p>
                    <p className="mb-6 text-lg text-slate-400">
                        Wet paper weighs more, so the scale shows a bigger number. But wet paper is harder to reuse,
                        so the buyer pays less per kilo. Dry paper weighs less and is worth more. That one detail
                        explains most of the difference between two offers for the same pile.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                            <h3 className="font-semibold text-white">The market moves</h3>
                            <p className="mt-1 text-sm text-slate-400">When demand for recycled material rises or falls, the per-kg rates follow it. Rates are checked again, not fixed forever.</p>
                        </div>
                        <div className="rounded-2xl border border-slate-700 bg-slate-800/70 p-5">
                            <h3 className="font-semibold text-white">Condition decides the offer</h3>
                            <p className="mt-1 text-sm text-slate-400">Dry, clean, separated scrap is easy to weigh and easy to value. Mixed or damp scrap is not, and the offer shows it.</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-[1.75rem] border border-slate-700 bg-slate-800 p-4 shadow-2xl">
                    <img
                        alt="Map of Lahore, the city this site's rates focus on"
                        src={map}
                        loading="lazy"
                        decoding="async"
                        className="w-full rounded-[1.25rem] object-cover opacity-80"
                    />
                </div>
            </div>
        </section>
    )
}

export default Engineering
