import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const faqs = [
    {
        question: 'What kinds of scrap does this site cover?',
        answer:
            'Newspapers, books, cardboard, plastic, iron, copper, and electronics. The live rates page lists the per-kg rate shown for each material: newspaper Rs. 80/kg, plastic Rs. 40/kg, iron Rs. 110/kg, electronics Rs. 200/kg, copper Rs. 1800/kg, and cardboard Rs. 30/kg.',
    },
    {
        question: 'Are the rates on this site guaranteed prices?',
        answer:
            'No. The rates are a guide, and they were last checked on 24 Nov 2026. A buyer may offer more or less depending on the material’s condition, the quantity, and the market on the day. Always confirm the rate, the weight, and the material type with your buyer before selling.',
    },
    {
        question: 'How should I sort scrap before selling it?',
        answer:
            'Start with the simplest split: paper and cardboard in one pile, plastic in another, metal in a third. Keep paper dry. Tie newspapers in a bundle and flatten cardboard boxes.\n\nKeep batteries and broken screens away from general scrap, and never mix copper in with iron — copper is worth Rs. 1800/kg and iron is worth Rs. 110/kg, so mixing them costs you money.',
    },
    {
        question: 'Does RaddiGo offer pickup booking on this site?',
        answer:
            'No. This site is informational: it publishes rates and recycling guides for Lahore scrap sellers. It does not take bookings, arrange pickups, or handle payments. You sell to a buyer of your own choice, using the rates here as your guide.',
    },
    {
        question: 'Is this site only about Lahore?',
        answer:
            'Yes, the rates on this site focus on Lahore. Other cities are listed on the coverage page, but no separate city rates for them are published yet. If you are outside Lahore, use these rates only as a rough guide and confirm the rate with a buyer in your own city.',
    },
    {
        question: 'Why do two buyers offer different rates for the same scrap?',
        answer:
            'Because the offer depends on more than the material. Wet paper is worth less than dry paper. A small mixed pile is worth less per kilo than a large sorted load. And rates move with the market, so the same material can be priced differently from one week to the next.\n\nAsk the buyer which rate applies to your material in its actual condition, and compare with a second buyer before you decide.',
    },
]

const FAQSection: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <section className="bg-slate-50 px-6 py-20" aria-labelledby="faq-heading">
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
            <div className="mx-auto max-w-6xl">
                <div className="mx-auto max-w-3xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-green">FAQ</p>
                    <h2 id="faq-heading" className="mt-3 text-3xl font-heading font-bold text-brand-dark">
                        The six questions every seller asks first
                    </h2>
                    <p className="mt-3 text-lg text-slate-600">
                        Short answers, no hedging. If your question is not here, the guides linked below go further.
                    </p>
                </div>

                <div className="mt-10 space-y-4">
                    {faqs.map((faq, i) => {
                        const isOpen = openIndex === i
                        const panelId = `faq-panel-${i}`
                        const buttonId = `faq-button-${i}`
                        return (
                            <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
                                <h3>
                                    <button
                                        id={buttonId}
                                        onClick={() => setOpenIndex(isOpen ? null : i)}
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        className="flex w-full items-center justify-between px-6 py-5 text-left"
                                    >
                                        <span className="text-lg font-semibold text-brand-dark">{faq.question}</span>
                                        <svg
                                            xmlns="http://www.w3.org/2000/svg"
                                            className={`h-5 w-5 shrink-0 text-brand-green transition-transform duration-200 ${
                                                isOpen ? 'rotate-180' : ''
                                            }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>
                                </h3>
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    className={`grid overflow-hidden px-6 transition-all duration-300 ${
                                        isOpen ? 'grid-rows-[1fr] pb-5 opacity-100' : 'grid-rows-[0fr] opacity-0'
                                    }`}
                                >
                                    <div className="min-h-0 space-y-3">
                                        {faq.answer.split('\n\n').map((para, j) => (
                                            <p key={j} className="text-slate-600">{para}</p>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>

                <div className="mt-10 text-center">
                    <NavLink
                        to="/faq"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        More questions →
                    </NavLink>
                </div>
            </div>
        </section>
    )
}

export default FAQSection
