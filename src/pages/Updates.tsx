import React from 'react'

import { NavLink } from 'react-router-dom'

import Navbar from '../components/layout/Navbar'

import Footer from '../components/layout/Footer'


// Dated updates feed (F3). One post per real change — a rate re-check, a
// new tool or guide, or a page improvement. NEVER backdate a post: each
// entry is written on the day the work actually happened.

const posts = [
    {
        date: '1 Dec 2026',
        title: 'Weekly rate check: no change',
        body: 'The second weekly rate check is done. All six published rates were re-checked against current market listings on 1 Dec 2026 — newspaper, plastic, iron, electronics, copper and cardboard — and none of them moved, so the published rates are unchanged.\n\nThe check is logged with its date on the rate history page, and the next check is on Tuesday 8 Dec 2026.',
    },
    {
        date: '26 Nov 2026',
        title: '7 new rate pages are live',
        body: "Seven new pages went live on 26 Nov 2026: a rate guide for each material — copper (tamba), iron (loha), newspaper (akhbar), plastic, cardboard and electronics — plus a 'raddi wala near me' guide for finding a kabari in Lahore and comparing offers.\n\nEach material page explains its grade, its per-maund value and how to sort and weigh it, using only the six published rates, last checked 24 Nov 2026: newspaper Rs. 80/kg, plastic Rs. 40/kg, iron Rs. 110/kg, electronics Rs. 200/kg, copper Rs. 1800/kg, cardboard Rs. 30/kg. All seven pages have been submitted to Google for indexing. No rates changed.",
    },
    {
        date: '24 Nov 2026',
        title: 'Weekly rate check: no change',
        body: 'The first weekly rate check is done. All six published rates were re-checked against current market listings on 24 Nov 2026 — newspaper, plastic, iron, electronics, copper and cardboard — and none of them moved, so the published rates are unchanged.\n\nThe check is logged with its date on the rate history page, and the next check is on Tuesday 1 Dec 2026.',
    },
    {
        date: '17 Nov 2026',
        title: 'Scrap-value calculator is live',
        body: 'There is a new calculator on the site. Enter the weight of each material and it works out the estimated value from the per-kg rates published here, for each material and all together. It has its own page (/calculator) and it is on the home page too.\n\nThe totals are indicative only. They are worked out from the published rates, and the rate and the weight should always be confirmed with the buyer before selling. The calculator uses exactly the six published rates and nothing else.',
    },
    {
        date: '17 Nov 2026',
        title: 'Site improvements: authorship, rate history, and clearer guides',
        body: 'Several improvements went live today. The About page now names Muhammad Nauman as the person who runs RaddiGo, and says in short how the rates are checked. A new rate-history page records every rate check with its real date.\n\nThe guides now explain grade and condition — clean versus mixed copper, for example, and dry versus wet paper — and link to real references. The footer was cleaned up. The six published rates are unchanged.',
    },
]


const Updates: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Updates</h1>
                <p className="mt-4 text-lg text-slate-600">
                    What changed on RaddiGo, and when. Every post below is dated on the day the work actually
                    happened — a rate check, a new tool, or a better guide. Newest first.
                </p>

                <div className="mt-10 space-y-8">
                    {posts.map((post) => (
                        <article key={post.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                            <p className="text-sm font-semibold text-brand-green">{post.date}</p>
                            <h2 className="mt-2 text-xl font-bold text-brand-dark">{post.title}</h2>
                            <div className="mt-2 space-y-3">
                                {post.body.split('\n\n').map((para, j) => (
                                    <p key={j} className="text-slate-600">{para}</p>
                                ))}
                            </div>
                        </article>
                    ))}
                </div>

                <p className="mt-10 text-slate-600">
                    Rate checks are logged separately, with their real dates, on the{' '}
                    <NavLink to="/rate-history" className="font-semibold text-brand-dark hover:text-brand-green">
                        rate history page
                    </NavLink>
                    .
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/calculator"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Try the calculator
                    </NavLink>
                    <NavLink to="/live-rates" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Live rates →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}


export default Updates
