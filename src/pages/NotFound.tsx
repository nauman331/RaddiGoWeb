import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'

const NotFound: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Page not found</h1>
                <p className="mt-4 text-lg text-slate-600">
                    The page you asked for does not exist on RaddiGo. It may have been moved, or the address
                    may have a typing mistake.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                    <NavLink
                        to="/"
                        className="rounded-full bg-brand-green px-5 py-2 font-semibold text-white"
                    >
                        Go to the homepage
                    </NavLink>
                    <NavLink
                        to="/live-rates"
                        className="rounded-full border border-slate-300 px-5 py-2 font-semibold text-brand-dark"
                    >
                        See today&apos;s live rates
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default NotFound
