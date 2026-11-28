import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'

const About: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">RaddiGo ki kahani</h1>
                <p className="mt-4 text-lg text-slate-600">
                    RaddiGo started with a simple problem. In Lahore, a person selling raddi often has no idea what
                    it is really worth. The buyer names a rate. The weight is guessed. And the seller agrees, because
                    there is nothing to check against. This site exists so that the seller has something to check.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">RaddiGo kaun chalata hai</h2>
                <p className="mt-3 text-slate-600">
                    This site is run by Muhammad Nauman, a full-stack developer based in Lahore. He writes the rates
                    and guides here. There is no team behind the site, no office, and no phone line. The only way to
                    reach us is email: hello@raddigo.pk. Nothing on this site pretends to be more than it is — it is
                    information and guidance, not a service.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Hum kya karte hain</h2>
                <p className="mt-3 text-slate-600">
                    RaddiGo is an information website. We publish per-kg scrap rates for Lahore — newspaper, plastic,
                    iron, copper, electronics and cardboard — and guides on sorting and recycling. The aim is simple:
                    when you know the rate, the weight and the material, you can make a better decision before you
                    sell.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Hum kya nahi karte</h2>
                <p className="mt-3 text-slate-600">This website does not take pickup bookings, does not send a collector, and does not pay anyone. Two rate pages still carry &lsquo;pickup&rsquo; in their web addresses — /lahore-pickup and /business-pickup — because those addresses were set when the site was first built.</p>
                <p className="mt-3 text-slate-600">They are rate and sorting guides only, not a booking service. If you find any other page that promises a booking or a pickup, email us about it and we will fix it.</p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Humari rehnumai ke usool</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li>Rates are shown clearly, per kg, with no hidden conditions.</li>
                    <li>Sorting guidance is written in plain words anyone can follow.</li>
                    <li>No made-up figures, no false claims, no half promises.</li>
                    <li>Rates are indicative and move with the market — that is stated on every rate page.</li>
                </ul>

                <p className="mt-10 text-slate-600">
                    Questions, a rate that looks wrong, or a suggestion? Write to us:{' '}
                    <a href="mailto:hello@raddigo.pk" className="font-semibold text-brand-dark hover:text-brand-green">
                        hello@raddigo.pk
                    </a>
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">RaddiGo kis ke liye hai</h2>
                <p className="mt-3 text-slate-600">For everyone who sells scrap in Lahore. Families who save old newspapers and boxes. Shopkeepers who end each day with cardboard and paper. Offices where old paper and electronics pile up.</p>
                <p className="mt-3 text-slate-600">Most sellers have never been told what their material is worth. They decide without information. This site is for them — whether they have one kilo or a whole heap. Clear information makes for a better decision.</p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Maloomat kaise tayaar ki jati hai</h2>
                <p className="mt-3 text-slate-600">
                    The rates and guidance on this site are written from general market understanding. No individual
                    dealer or buyer is named, and the rates are not one buyer's offer. Rates are shown per kg,
                    clearly, and every rate page says they are indicative and move with the market.
                </p>
                <p className="mt-3 text-slate-600">Rates are now re-checked on a schedule. Each check — its date and its result, changed or not — is recorded on the rate history page. The first check happened on 24 Nov 2026 and found no change. The next check is on Tuesday 1 Dec 2026. Until a check changes a rate, the published rates stay as they are.</p>
                <p className="mt-3 text-slate-600">Sorting guidance is written in plain words, not technical terms. We publish no false figures, no false claims and no half promises. What you read here is guidance only. Always confirm the rate and the weight with your buyer before you sell.</p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Recycling kyun zaroori hai</h2>
                <p className="mt-3 text-slate-600">Selling raddi is not only about money. It is also recycling. Paper, cardboard, plastic and iron can all be used again. When they are reused, there is less waste and less need for new material.</p>
                <p className="mt-3 text-slate-600">Clean, dry, sorted raddi is easy to recycle. Mixed or wet waste often ends up thrown away. So sorting, keeping things dry and selling each material separately is good for your price — and for the city around you.</p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Aam sawalat</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Kya yeh site free hai?</strong> Yes. Reading the rates and guides here is free. There is
                    no booking and no payment.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Rate roz badalta hai?</strong> Rates move with the market. Check the live rates page again
                    before you sell.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Kya yeh site pickup karti hai?</strong> No. This website does not take pickup bookings or
                    send a collector. It only gives information.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Koi sawal ya rate ki ghalti ho to kya karein?</strong> Email us — hello@raddigo.pk — and
                    we will correct it.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Rate ki ghalti ki report kaise karein</h2>
                <p className="mt-3 text-slate-600">
                    If you find a wrong rate or old information on any page, email us at hello@raddigo.pk. Tell us the
                    page name, the wrong rate and the rate you think is right, and we will fix it quickly. Your
                    report makes the site better for everyone, and wrong information gets corrected in time.
                </p>

                <p className="mt-10 text-sm text-slate-500">Last updated: 26 Nov 2026</p>

                <div className="mt-8 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Live rates dekhein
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

export default About
