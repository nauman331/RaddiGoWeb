import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'

const Privacy: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Privacy Policy</h1>
                <p className="mt-2 text-sm text-slate-500">Last updated: 26 Nov 2026</p>
                <p className="mt-4 text-slate-600">
                    This policy explains what data this website collects, why it is collected, and what choices you
                    have. There is no account, booking, or pickup service on this site, so we do not collect pickup
                    history or account data.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">1. Hum kya data jama karte hain</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li>
                        <strong>Analytics data:</strong> This site uses Google Analytics. It usually records which
                        page was viewed, for how long, from which device or browser, and from which city or country
                        the visit came. This data is used to improve the site, not to identify you.
                    </li>
                    <li>
                        <strong>Email agar aap humein likhein:</strong> If you email us, we will have your email
                        address and your message, only to answer your question. We do not sell your email address and
                        we do not add it to any marketing list.
                    </li>
                    <li>
                        <strong>Cookies:</strong> This site uses cookies — analytics cookies set by Google Analytics,
                        and advertising cookies set by Google and its partners if ads are shown. This site has no
                        account or sign-in, so it sets no cookies to remember who you are. See our Cookie Policy for
                        detail.
                    </li>
                </ul>
                <p className="mt-3 text-slate-600">
                    We do not ask for, and do not collect, your name, phone number, address, payment details, or
                    pickup history — because no such service exists on this site.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">2. Google aur ishteharat se mutaliq disclosure</h2>
                <p className="mt-3 text-slate-600">
                    Google may show ads on this site. Google, as a third-party vendor, uses cookies to show ads,
                    including the DoubleClick cookie. The DoubleClick cookie helps Google and its partners show you
                    ads based on your earlier visits to this site and to other sites on the internet.
                </p>
                <p className="mt-3 text-slate-600">
                    You can turn off personalised ads through the DoubleClick cookie in Google Ads Settings. You can
                    also turn off personalised ads from third-party vendors through www.aboutads.info. Google's own
                    advertising and privacy policies are on Google's website.
                </p>
                <p className="mt-3 text-slate-600">
                    This site's Google AdSense publisher ID is pub-9666180146292972, published in the ads.txt file.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">3. Teesre fareeq</h2>
                <p className="mt-3 text-slate-600">
                    Apart from analytics and advertising, we do not sell, rent, or share your data with any third
                    party for marketing. Third-party services, such as Google Analytics and Google advertising, have
                    their own privacy policies, which are on their websites.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">4. Data kitni der rakha jata hai</h2>
                <p className="mt-3 text-slate-600">
                    Analytics data is kept only as long as needed to understand how the site is used, and then it is
                    combined into totals or deleted. Messages sent by email are kept for a reasonable time to answer
                    them and keep a record, then deleted.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">5. Aap ke ikhtiyarat</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li>You can block or delete cookies in your browser settings, but some parts of the site may not work as well.</li>
                    <li>You can turn off personalised ads in Google Ads Settings.</li>
                    <li>If you emailed us and want that message deleted, email us and say so.</li>
                </ul>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">6. Bachon ki privacy</h2>
                <p className="mt-3 text-slate-600">
                    This site is not made for children, and we do not knowingly collect data from children under 13.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">7. Policy mein tabdeeli</h2>
                <p className="mt-3 text-slate-600">
                    We may update this policy from time to time. The new policy applies from the day it is published
                    on this page.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">8. Rabta</h2>
                <p className="mt-3 text-slate-600">
                    RaddiGo is run by Muhammad Nauman, based in Lahore. Privacy ke bare mein koi sawal ho to humein
                    email karein:{' '}
                    <a href="mailto:hello@raddigo.pk" className="font-semibold text-brand-dark hover:text-brand-green">
                        hello@raddigo.pk
                    </a>
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink to="/cookie-policy" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Cookie Policy →
                    </NavLink>
                    <NavLink to="/terms" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Terms of Service →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Privacy
