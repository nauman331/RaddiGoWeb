import React from 'react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { NavLink } from 'react-router-dom'

const faqs = [
    {
        question: 'RaddiGo kya hai?',
        answer: 'RaddiGo is an information website. It publishes per-kg scrap rates for Lahore and guides on recycling. It does not take pickup bookings and it does not handle payments.',
    },
    {
        question: 'Is site par kon se materials ke rates hain?',
        answer: 'Newspaper Rs. 80/kg, plastic Rs. 40/kg, iron Rs. 110/kg, electronics Rs. 200/kg, copper Rs. 1800/kg, and cardboard Rs. 30/kg. All six rates are on the live rates page.',
    },
    {
        question: 'Kya yeh rates pakki qeemat hain?',
        answer: 'No. These rates are indicative. They change with the market, the condition of the material, and the quantity. Before you sell, confirm the rate, the weight, and the type of material with your buyer.',
    },
    {
        question: 'Raddi bechne se pehle kya karna chahiye?',
        answer: 'First check the rate. Then sort your material: dry paper on its own, plastic on its own, iron on its own, electronics on their own. Then ask more than one buyer and compare before you decide.',
    },
    {
        question: 'Kagaz aur cardboard ko kaise sort karein?',
        answer: 'Keep paper and cardboard dry and clean. Flatten boxes before you hand them over. Keep wet paper, or paper stained with food, separate. Wet paper is worth less.',
    },
    {
        question: 'Plastic ko kaise sort karein?',
        answer: 'Rinse plastic containers and let them dry. Separate them by type where you can, and take the caps off. Clean, dry plastic gets a better price.',
    },
    {
        question: 'Loha aur tamba mein kya farq hai rate ke lihaz se?',
        answer: 'Copper is worth far more than iron. On this site copper is Rs. 1800/kg and iron is Rs. 110/kg. A maund of copper is Rs. 72,000 and a maund of iron is Rs. 4,400. Never hand them over mixed. Weigh each one separately.',
    },
    {
        question: 'Electronics aur battery ka kya karna chahiye?',
        answer: 'Keep electronics and batteries completely separate from other scrap. Do not break a battery open, crush it, or burn it. Do not open a device yourself.',
    },
    {
        question: 'Kya RaddiGo Lahore ke ilawa bhi rates deta hai?',
        answer: 'The rates on this site are for Lahore. No separate city rates have been published for Islamabad, Rawalpindi, or Karachi yet. The coverage page says this plainly.',
    },
    {
        question: 'Do buyers ek hi scrap ke liye mukhtalif rate kyun dete hain?',
        answer: 'Because the rate depends on the material, its condition, the weight, the quantity, and the market on that day. Clean, dry, sorted material usually gets a better offer.',
    },
    {
        question: 'Payment kaise hoti hai?',
        answer: 'Payment is agreed between you and the buyer. This website does not pay anyone and is not part of the deal. Agree the terms — when and how you will be paid — before you sell.',
    },
    {
        question: 'Koi ghalti ya sawal ho to kahan rabta karein?',
        answer: 'Email us: hello@raddigo.pk. Write about a wrong rate, old booking information on a page, or a guide you would like us to write.',
    },
]

const FAQPage: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'FAQPage',
                            mainEntity: faqs.map((f) => ({
                                '@type': 'Question',
                                name: f.question,
                                acceptedAnswer: { '@type': 'Answer', text: f.answer },
                            })),
                        }),
                    }}
                />
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Aksar pooche jane wale sawalat</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Straight answers to the questions people ask most — about rates, materials, sorting, Lahore
                    coverage, and payment. RaddiGo is an information site. It is not a booking or pickup service.
                </p>

                <div className="mt-10 space-y-6">
                    {faqs.map((faq) => (
                        <div key={faq.question} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-brand-dark">{faq.question}</h2>
                            <p className="mt-2 text-slate-600">{faq.answer}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Live rates dekhein
                    </NavLink>
                    <NavLink to="/contact" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Contact karein →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default FAQPage
