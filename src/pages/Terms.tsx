import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'

const Terms: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Terms of Service</h1>
                <p className="mt-2 text-sm text-slate-500">Last updated: 26 Nov 2026</p>
                <p className="mt-4 text-slate-600">
                    By using this website, you agree to these terms. If you do not agree, please do not use the site.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">1. Yeh site kya hai</h2>
                <p className="mt-3 text-slate-600">
                    RaddiGo is an information website, run by Muhammad Nauman, based in Lahore. It publishes scrap
                    rates and recycling guidance for Lahore. It does not offer pickup booking, a collector service, or
                    payments. The information here is guidance only — not a promise to buy or sell.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">2. Rates indicative hain</h2>
                <p className="mt-3 text-slate-600">
                    The rates published here are indicative. They can change with the market, the condition of the
                    material, the weight, and the quantity. No buyer is bound to buy or sell at the rate shown here.
                    Before you sell, confirming the rate, the weight, and the type of material with your buyer is
                    your responsibility.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">3. Qabil-e-qubool istemal</h2>
                <p className="mt-3 text-slate-600">
                    Use this site honestly. Do not present the rates here as a guaranteed offer, or as RaddiGo buying
                    or selling scrap. Do not use the RaddiGo name or logo to imply that another service is ours or is
                    endorsed by us. Do not try to disrupt the site, and do not collect information from it in bulk.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">4. Koi transaction humari zimmedari nahi</h2>
                <p className="mt-3 text-slate-600">
                    Any deal between you and a buyer — the rate, the weight, the payment, or the delivery of the
                    material — is between the two of you only. RaddiGo is not part of that deal and is not
                    responsible for any loss, dispute, or payment problem that comes from it.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">5. Maloomat ka istemal</h2>
                <p className="mt-3 text-slate-600">
                    The information on this site may be read and shared for personal, non-commercial use, as long as
                    it is not presented falsely and RaddiGo is named as the source. The name, logo, or information of
                    this site may not be used for any deception, false claim, or to present another service as ours.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">6. Durustgi ki koshish, guarantee nahi</h2>
                <p className="mt-3 text-slate-600">
                    We try to keep the rates and guides correct and up to date, but we do not guarantee that every
                    piece of information will be complete or free of mistakes at all times. If you spot a mistake,
                    email us so we can correct it.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">7. Teesre fareeq ke links aur ishteharat</h2>
                <p className="mt-3 text-slate-600">
                    This site may carry links or ads from third parties, such as Google ads. Those sites have their
                    own privacy policies and terms, and RaddiGo is not responsible for them. See our Privacy Policy
                    and Cookie Policy for more detail.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">8. Zimmedari ki had</h2>
                <p className="mt-3 text-slate-600">
                    RaddiGo is not responsible for any loss from a decision, sale, or handling step taken on the basis
                    of the information on this site, except where the law does not allow that limit. Safety tips are
                    general guidance, not professional safety advice for any particular job.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">9. Sharaait mein tabdeeli</h2>
                <p className="mt-3 text-slate-600">
                    We may update these terms from time to time. The new terms apply from the day they are published
                    on this page. Continued use of the site means you accept the new terms.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">10. Rabta</h2>
                <p className="mt-3 text-slate-600">
                    In sharaait ke bare mein koi sawal ho to humein email karein:{' '}
                    <a href="mailto:hello@raddigo.pk" className="font-semibold text-brand-dark hover:text-brand-green">
                        hello@raddigo.pk
                    </a>
                </p>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink to="/privacy" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Privacy Policy →
                    </NavLink>
                    <NavLink to="/cookie-policy" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Cookie Policy →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default Terms
