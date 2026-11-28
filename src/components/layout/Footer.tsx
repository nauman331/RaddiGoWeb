import React from 'react'
import { NavLink } from 'react-router-dom'

// Mirrors the nav's link groups 1:1 so every route linked in the header
// is also linked in the footer — redundant internal linking is good for
// crawl coverage and gives users a second way to find a page.
const footerColumns = [
    {
        heading: 'Services',
        links: [
            { label: 'How it works', to: '/how-it-works' },
            { label: 'Live rates', to: '/live-rates' },
            { label: 'Lahore rates', to: '/lahore-pickup' },
            { label: 'Business rates', to: '/business-pickup' },
            { label: 'Sell scrap', to: '/sell-scrap' },
            { label: 'Pricing', to: '/pricing' },
            { label: 'Calculator', to: '/calculator' },
        ],
    },
    {
        heading: 'Learn',
        links: [
            { label: 'Safety', to: '/safety' },
            { label: 'FAQ', to: '/faq' },
            { label: 'About', to: '/about' },
            { label: 'Coverage', to: '/coverage' },
            { label: 'Recycling guide', to: '/recycling-guide' },
            { label: 'How scrap rates work', to: '/how-scrap-rates-work' },
            { label: 'Sort scrap at home', to: '/sort-scrap-at-home' },
            { label: 'Materials explained', to: '/materials-recycling-explained' },
            { label: 'Rate history', to: '/rate-history' },
            { label: 'Updates', to: '/updates' },
            { label: 'Raddi wala near me', to: '/raddi-wala-near-me' },
        ],
    },
    {
        heading: 'Company',
        links: [
            { label: 'Contact', to: '/contact' },
            { label: 'Get started', to: '/get-started' },
            { label: 'Terms', to: '/terms' },
            { label: 'Privacy', to: '/privacy' },
            { label: 'Cookie Policy', to: '/cookie-policy' },
        ],
    },
]

const Footer: React.FC = () => {
    const year = new Date().getFullYear()

    return (
        <footer className="border-t border-slate-100 bg-white pb-8" role="contentinfo">

            <div className="mx-auto max-w-7xl px-6">
                <div className="grid grid-cols-2 gap-x-8 gap-y-10 py-12 text-slate-700 sm:grid-cols-3 lg:grid-cols-5">
                    {/* Brand + contact — spans full width on mobile, 2 cols on desktop */}
                    <div className="col-span-2 sm:col-span-3 lg:col-span-2">
                        <NavLink to="/" className="flex items-center gap-3">
                            <div>
                                <h3 className="font-heading text-lg font-bold text-brand-dark">RaddiGo</h3>
                                <p className="max-w-xs text-sm text-slate-500">
                                    Lahore scrap rates, sorting guides, aur recycling maloomat — asaan aur saaf tareeqay se.
                                </p>
                            </div>
                        </NavLink>

                        <a href="mailto:hello@raddigo.pk" className="mt-4 inline-block text-sm text-slate-500 hover:text-brand-green">
                            hello@raddigo.pk
                        </a>

                        <p className="mt-2 text-sm text-slate-500">Run by Muhammad Nauman, Lahore.</p>

                    </div>

                    {/* Link columns */}
                    {footerColumns.map((col) => (
                        <nav key={col.heading} aria-label={col.heading}>
                            <h4 className="mb-3 text-sm font-semibold text-brand-dark">{col.heading}</h4>
                            <ul className="space-y-2.5">
                                {col.links.map((link) => (
                                    <li key={link.to}>
                                        <NavLink to={link.to} className="text-sm text-slate-500 transition hover:text-brand-green">
                                            {link.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    {/* Rates + guides — this site does not offer booking or an app */}
                    <div className="col-span-2 sm:col-span-3 lg:col-span-5 lg:border-t lg:border-slate-100 lg:pt-8">
                        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                            <div>
                                <h4 className="mb-2 text-sm font-semibold text-brand-dark">Start with the rates</h4>
                                <p className="mb-3 max-w-sm text-sm text-slate-500">
                                    Check the per-kg rate, sort your scrap, and compare offers before you sell.
                                </p>
                                <div className="flex flex-wrap gap-3">
                                    <NavLink
                                        to="/live-rates"
                                        className="inline-block rounded-full bg-brand-green px-5 py-2.5 text-sm font-semibold text-white"
                                    >
                                        View live rates
                                    </NavLink>
                                    <NavLink
                                        to="/recycling-guide"
                                        className="inline-block rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-brand-dark"
                                    >
                                        Recycling guide
                                    </NavLink>
                                </div>
                            </div>
                            <div className="max-w-sm text-sm text-slate-500">
                                <p>
                                    Questions about a rate or a guide? Email{' '}
                                    <a href="mailto:hello@raddigo.pk" className="font-semibold text-brand-dark hover:text-brand-green">
                                        hello@raddigo.pk
                                    </a>
                                    . This site does not take bookings or payments.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col items-center gap-3 border-t border-slate-100 pt-6 text-sm text-slate-500 sm:flex-row sm:justify-between">
                    <p>&copy; {year} RaddiGo. Pakistan mein banaya gaya.</p>
                    <div className="flex items-center gap-4">
                        <NavLink to="/terms" className="hover:text-brand-green">Terms</NavLink>
                        <NavLink to="/privacy" className="hover:text-brand-green">Privacy</NavLink>
                        <NavLink to="/contact" className="hover:text-brand-green">Contact</NavLink>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
