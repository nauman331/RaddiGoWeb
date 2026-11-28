import React from 'react'
import { sellScrapWhatsAppUrl } from '../data/contact'

type SellScrapCtaProps = {
    /** Material to prefill in the WhatsApp message, e.g. 'Iron' or 'Copper'. */
    material?: string
}

// "Sell your scrap" call to action. RaddiGo itself does not buy scrap and
// does not do pickups — the button connects the seller with a verified
// dealer in their area, and the dealer handles pickup, weighing and payment.
const SellScrapCta: React.FC<SellScrapCtaProps> = ({ material }) => {
    return (
        <section className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm" aria-labelledby="sell-scrap-heading">
            <h2 id="sell-scrap-heading" className="text-2xl font-bold text-brand-dark">
                Sell your scrap through a verified dealer
            </h2>
            <p className="mt-3 text-slate-600">
                Send your material, approximate weight and area on WhatsApp. RaddiGo does not buy scrap itself
                and does not do pickups — we connect you with a verified dealer in your area, and the dealer
                arranges the pickup, weighs in front of you, and pays on the spot.
            </p>
            <a
                href={sellScrapWhatsAppUrl(material)}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
            >
                Apna scrap bechna hai? WhatsApp par rate poochhein
            </a>
        </section>
    )
}

export default SellScrapCta
