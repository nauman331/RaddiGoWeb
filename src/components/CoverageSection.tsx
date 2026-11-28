import React from 'react'
import { NavLink } from 'react-router-dom'

const cities = [
    { name: 'Lahore', note: 'Rates covered on this site', live: true },
    { name: 'Islamabad', note: 'No city rates published yet', live: false },
    { name: 'Rawalpindi', note: 'No city rates published yet', live: false },
    { name: 'Karachi', note: 'No city rates published yet', live: false },
]

const CoverageSection: React.FC = () => {
    return (
        <section className="bg-white px-6 py-20" aria-labelledby="coverage-heading">
            <div className="mx-auto max-w-7xl">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-green">City coverage</p>
                    <h2 id="coverage-heading" className="mt-3 text-3xl font-heading font-bold text-brand-dark">
                        Lahore only, for now. The rest are labelled, not guessed.
                    </h2>
                    <p className="mt-4 text-lg text-slate-600">
                        Every rate on this site was checked for Lahore. If you are in Islamabad, Rawalpindi, or
                        Karachi, do not use the Lahore figure as your price. Rates change from city to city, and this
                        site would rather say so than publish a number it has not checked.
                    </p>
                    <p className="mt-4 text-lg text-slate-600">
                        The Lahore rates can still help as a rough guide elsewhere. But confirm the rate with a buyer
                        in your own city before you sell. This site does not offer pickup in any city.
                    </p>
                </div>

                <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {cities.map((city) => (
                        <li
                            key={city.name}
                            className={`rounded-2xl border p-6 shadow-sm ${
                                city.live ? 'border-brand-green/30 bg-brand-light' : 'border-slate-200 bg-slate-50'
                            }`}
                        >
                            <h3 className="text-xl font-bold text-brand-dark">{city.name}</h3>
                            <p className={`mt-2 text-sm font-semibold ${city.live ? 'text-brand-green' : 'text-slate-500'}`}>
                                {city.note}
                            </p>
                        </li>
                    ))}
                </ul>

                <div className="mt-10 text-center">
                    <NavLink
                        to="/coverage"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        About coverage →
                    </NavLink>
                </div>
            </div>
        </section>
    )
}

export default CoverageSection
