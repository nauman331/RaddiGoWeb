import React from 'react'
import { NavLink } from 'react-router-dom'
import rikshaw from '../assets/rikshaw.jpeg'
import van from '../assets/van.jpeg'
import digitalscale from '../assets/digitalscale.jpeg'

// General advice for selling scrap anywhere — not a RaddiGo booking flow.
// RaddiGo does not offer pickup booking on this site.
// Each step uses a different real photo; the hero image (raddi.jpeg) is
// used once on the home page, in the Hero, and not repeated here.
const steps = [
    {
        title: 'Ask the rate before the weighing',
        description:
            'When the buyer arrives, ask the per-kg rate for each material first, while the scrap is still in your hands. A rate agreed after the weighing is harder to question.',
        img: rikshaw,
        alt: 'Rickshaw loaded with scrap materials',
    },
    {
        title: 'Weigh each material on its own',
        description:
            'Paper, plastic, iron, and copper go on the scale separately. Check the scale reads zero before the first item, and write each weight down as it is weighed.',
        img: digitalscale,
        alt: 'Digital weighing scale used for scrap',
    },
    {
        title: 'Do the maths, then decide',
        description:
            'Multiply each weight by its rate and add the totals. If the buyer’s figure is lower, ask why before you agree. A second offer costs a phone call and can change the result.',
        img: van,
        alt: 'Van used to carry sorted scrap',
    },
]

const Process: React.FC = () => {
    return (
        <section className="bg-white px-6 py-20" aria-labelledby="process-heading">
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-green">How it works</p>
                    <h2 id="process-heading" className="mt-3 text-3xl font-heading font-bold text-brand-dark">
                        The day you sell: rate, scale, maths
                    </h2>
                    <p className="mt-3 text-lg text-slate-600">
                        Selling scrap takes about ten minutes. Most of that time is weighing. The part that decides
                        whether you got a fair deal happens before the scale: knowing the rate and watching the weight.
                    </p>
                </div>

                <ol className="grid gap-8 md:grid-cols-3">
                    {steps.map((step, i) => (
                        <li
                            key={step.title}
                            className="group rounded-[1.5rem] border border-slate-100 bg-white p-6 shadow-[0_10px_40px_rgba(11,61,46,0.08)] transition hover:-translate-y-1 hover:border-brand-green"
                        >
                            <div className="mb-4 h-40 overflow-hidden rounded-xl bg-slate-100">
                                <img
                                    alt={step.alt}
                                    src={step.img}
                                    loading="lazy"
                                    decoding="async"
                                    className="h-full w-full object-cover opacity-80 transition group-hover:scale-105"
                                />
                            </div>
                            <p className="mb-1 text-sm font-semibold text-brand-green">Step {i + 1}</p>
                            <h3 className="mb-2 text-xl font-bold text-brand-dark">{step.title}</h3>
                            <p className="text-slate-600">{step.description}</p>
                        </li>
                    ))}
                </ol>

                <div className="mt-10 text-center">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        See the rates
                    </NavLink>
                </div>
            </div>
        </section>
    )
}

export default Process
