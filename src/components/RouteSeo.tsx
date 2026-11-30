import React from 'react'
import { useLocation } from 'react-router-dom'

// Per-route SEO tags for the SPA shell. index.html carries one static
// title/description/canonical for the home page; without this, every route
// would declare the homepage as its canonical, and Google would treat all
// pages as duplicates of home. This keeps each route's title, description
// and canonical accurate. No booking, app or service promises anywhere:
// this is an informational rates-and-guides site.
// Exported so the prerender script can reuse the same titles,
// descriptions and canonicals that the client sets at runtime.
//
// Length rules applied to every entry (checked 28 Nov 2026):
// title 25-60 chars, description 120-160 chars, all unique.
// The '/' and '/live-rates' titles are the Day-2 titles confirmed live
// and must not be changed without a new decision.
// Published rates are never changed here: newspaper 80, plastic 40,
// iron 110, electronics 200, copper 1800, cardboard 30 Rs/kg.
export const ROUTE_SEO: Record<string, { title: string; description: string }> = {
    '/': {
        title: 'Raddi Rate in Lahore Today per kg (26 Nov 2026) | RaddiGo',
        description:
            'Lahore raddi rate today per kg: newspaper Rs. 80, copper Rs. 1800, iron Rs. 110, plastic Rs. 40, cardboard Rs. 30. Checked 24 Nov 2026.',
    },
    '/how-it-works': {
        title: 'How Scrap Selling Works | RaddiGo',
        description:
            'How selling scrap generally works: check the rate, sort and weigh honestly, compare offers, then sell. An informational guide — no booking, no app.',
    },
    '/live-rates': {
        title: 'Live Raddi Rates Lahore Today | Copper 1800, Iron 110/kg',
        description:
            'Live scrap rates in Lahore, checked 24 Nov 2026: copper Rs. 1800/kg, iron Rs. 110/kg, newspaper Rs. 80/kg. Sort, weigh and compare offers first.',
    },
    '/safety': {
        title: 'Scrap Handling Safety Tips for Home Sellers | RaddiGo',
        description:
            'Safety tips for handling scrap at home: gloves and sorting hazards, electronics and batteries, sharp edges and heavy lifting. Stay safe while you sort and sell.',
    },
    '/get-started': {
        title: 'How to Use RaddiGo: Rates and Guides | RaddiGo',
        description:
            "How to use RaddiGo's rates and guides: find a material, check its rate, sort it, and compare offers before you sell. Start with the live rates page.",
    },
    '/about': {
        title: 'About RaddiGo — Lahore Scrap Rates and Guides',
        description:
            'RaddiGo is an informational site for Lahore scrap sellers: per-kg rates and recycling guides. It does not offer pickup booking.',
    },
    '/lahore-pickup': {
        title: 'Lahore Scrap Rates per kg | Raddi Wala Near Me – RaddiGo',
        description:
            'Lahore scrap rates per kg and how to find a kabari near you: Misri Shah, Badami Bagh and Bund Road areas, sorting tips and today’s rates.',
    },
    '/business-pickup': {
        title: 'Business Scrap Rates for Shops and Offices | RaddiGo',
        description:
            'Sorting and rates for shops, offices and warehouses: bulk scrap, material separation, and per-kg Lahore rates. Compare offers before you sell.',
    },
    '/sell-scrap': {
        title: 'Sell Scrap: Materials & Rates | RaddiGo',
        description:
            'Materials, rates and sorting tips for selling scrap: paper, cardboard, plastic, iron, copper and electronics. Check the rate, sort honestly, compare offers.',
    },
    '/pricing': {
        title: 'Scrap Pricing in Lahore per kg (26 Nov 2026) | RaddiGo',
        description:
            'How scrap pricing works in Lahore: per-kg rates, what moves the rate, and worked examples. Newspaper 80, plastic 40, iron 110, copper 1800 Rs/kg.',
    },
    '/coverage': {
        title: 'Coverage: Lahore Scrap Rates Focus | RaddiGo',
        description:
            'RaddiGo focuses on Lahore scrap rates and does not yet publish rates for other cities. Use Lahore rates only as a rough guide elsewhere and confirm locally.',
    },
    '/recycling-guide': {
        title: 'Recycling Guide: Sort Scrap the Right Way | RaddiGo',
        description:
            'How to sort scrap properly: paper, cardboard, plastic, metal and electronics recycling explained, with simple steps to keep materials clean, dry and separated.',
    },
    '/contact': {
        title: 'Contact RaddiGo | Email Us About Rates',
        description:
            'Contact RaddiGo by email at hello@raddigo.pk about a wrong rate, a guide request, or a question. This site is informational and does not take bookings.',
    },
    '/faq': {
        title: 'Frequently Asked Questions About Scrap Rates | RaddiGo',
        description:
            'Answers to common questions about scrap rates, materials, sorting, and what this site does and does not offer. No booking, no pickup service.',
    },
    '/terms': {
        title: 'Terms of Service for Using RaddiGo',
        description:
            'Terms for using RaddiGo, an informational scrap-rates and recycling-guide site. Rates are indicative only — confirm the rate and weight with your buyer.',
    },
    '/privacy': {
        title: 'Privacy Policy: How RaddiGo Handles Data | RaddiGo',
        description:
            'How RaddiGo handles analytics, cookies, and Google advertising, including opt-outs. Read what data is collected and how to control it.',
    },
    '/cookie-policy': {
        title: 'Cookie Policy: What RaddiGo Uses | RaddiGo',
        description:
            'What cookies this site uses — necessary, analytics and advertising cookies — and how to control them in your browser settings, including opt-outs.',
    },
    '/how-scrap-rates-work': {
        title: 'How Scrap Rates Work in Lahore | RaddiGo',
        description:
            'Why scrap rates change and how to judge an offer: market demand, material quality, and quantity. Learn what moves the per-kg rate before you sell.',
    },
    '/sort-scrap-at-home': {
        title: 'Sort Scrap at Home for Better Rates | RaddiGo',
        description:
            'A simple home sorting system for paper, plastic, metal and electronics to get fair value. Ten minutes of sorting a week can mean a better offer.',
    },
    '/materials-recycling-explained': {
        title: 'Materials Recycling Explained | RaddiGo',
        description:
            'Paper, plastic and metal recycling explained: what each material is, how it is recycled, and how to sort it at home for a fair offer from your buyer.',
    },
    '/scrap-weighing-tips': {
        title: 'Scrap Weighing Tips: Fair Weight in Lahore | RaddiGo',
        description:
            'Make sure your scrap weight is fair: check the scale, understand katt deductions, weigh in front of you, and keep your own record before you sell.',
    },
    '/fair-scrap-price': {
        title: 'How to Get a Fair Price for Scrap in Lahore | RaddiGo',
        description:
            'Get a fair price for scrap in Lahore: know the rate first, sort before you sell, compare two offers, and agree rate and weight before weighing.',
    },
    '/calculator': {
        title: 'Scrap Value Calculator — Lahore Rates | RaddiGo',
        description:
            "Work out what your scrap is worth: enter the weight of each material and get an estimated total from RaddiGo's published per-kg Lahore rates. Indicative only.",
    },
    '/updates': {
        title: 'Updates: New Pages, Tools and Rate Checks | RaddiGo',
        description:
            'What changed on RaddiGo, and when: new tools, rate checks, and guide updates, each dated on the day the work happened. Newest first.',
    },
    '/rate-history': {
        title: 'Rate History: Every Lahore Rate Check | RaddiGo',
        description:
            'A public log of every RaddiGo rate check: the date of each check and whether any rate changed. Rates only change after a real re-check.',
    },
    '/copper-rate-lahore': {
        title: 'Copper (Tamba) Scrap Rate in Lahore Today | RaddiGo',
        description:
            'Copper scrap rate in Lahore: Rs 1800/kg for household copper. Clean wire, mixed copper and per-maund prices explained, plus how to get a fair offer.',
    },
    '/iron-rate-lahore': {
        title: 'Iron (Loha) Scrap Rate in Lahore Today | RaddiGo',
        description:
            'Iron scrap rate in Lahore: Rs 110/kg. HMS grades, rebar and structural iron, per-maund prices, and how condition affects the offer.',
    },
    '/newspaper-rate-lahore': {
        title: 'Newspaper (Akhbar) Raddi Rate in Lahore Today | RaddiGo',
        description:
            'Old newspaper raddi rate in Lahore: Rs 80/kg for clean, dry, bundled paper. Per-maund price, grade differences, and sorting tips.',
    },
    '/plastic-rate-lahore': {
        title: 'Plastic Scrap Rate in Lahore Today | RaddiGo',
        description:
            'Plastic scrap rate in Lahore: Rs 40/kg for mixed household plastic. PET, HDPE and PP grades, per-maund prices, and sorting tips.',
    },
    '/cardboard-rate-lahore': {
        title: 'Cardboard (Gatta) Rate in Lahore Today | RaddiGo',
        description:
            'Cardboard (gatta) rate in Lahore: Rs 30/kg. Corrugated vs mixed board, per-maund prices, and how to keep boxes dry for a better offer.',
    },
    '/electronics-rate-lahore': {
        title: 'Electronics & E-Waste Scrap Rate in Lahore | RaddiGo',
        description:
            'Electronics scrap rate in Lahore: Rs 200/kg. What affects the value of old phones, laptops and circuit boards, plus safe battery handling.',
    },
    '/brass-rate-lahore': {
        title: 'Brass (Peetal) Scrap Rate in Lahore | RaddiGo',
        description:
            'Brass (peetal) scrap in Lahore: why there is no single fixed rate, yellow vs red brass, where it hides at home, and how to get today’s rate.',
    },
    '/aluminium-rate-lahore': {
        title: 'Aluminium Scrap Rate in Lahore | RaddiGo',
        description:
            'Aluminium scrap in Lahore: extrusions, cast, sheet and cans explained, what changes the offer, and how to get today’s rate from a verified dealer.',
    },
    '/battery-rate-lahore': {
        title: 'Battery Scrap Rate in Lahore | RaddiGo',
        description:
            'Old car, truck and UPS batteries as scrap in Lahore: what buyers pay for, lead-acid safety, and how to get today’s rate. Never open a battery.',
    },
    '/raddi-wala-near-me': {
        title: 'Raddi Wala Near Me in Lahore – Find a Kabari | RaddiGo',
        description:
            'How to find a raddi wala (kabari) near you in Lahore: mandi areas, what to ask, how rates and weighing work. An informational guide — no booking.',
    },
}

const OG_IMAGE = 'https://www.raddigo.tech/logo1.jpeg'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
    let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
    if (!el) {
        el = document.createElement('meta')
        el.setAttribute(attr, key)
        document.head.appendChild(el)
    }
    el.setAttribute('content', content)
}

function upsertCanonical(href: string) {
    let el = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!el) {
        el = document.createElement('link')
        el.setAttribute('rel', 'canonical')
        document.head.appendChild(el)
    }
    el.setAttribute('href', href)
}

const RouteSeo: React.FC = () => {
    const location = useLocation()
    React.useEffect(() => {
        // Normalise a trailing slash: Vercel serves the prerendered
        // /live-rates/index.html for /live-rates/ too, with the non-slash
        // canonical. Without this, hydration would rewrite the canonical
        // to the slashed URL and create a duplicate-URL pair.
        const path = location.pathname.replace(/\/+$/, '') || '/'
        const known = ROUTE_SEO[path]
        if (!known) {
            // Unknown path: never fall back to the homepage title and
            // canonical (that is a soft 404). Show a plain not-found page,
            // keep it out of search results, and drop any canonical left
            // over from the previous page.
            document.title = 'Page Not Found | RaddiGo'
            upsertMeta('name', 'description', 'The page you asked for does not exist on RaddiGo.')
            upsertMeta('name', 'robots', 'noindex')
            document.querySelector('link[rel="canonical"]')?.remove()
            return
        }
        const seo = known
        const url = `https://www.raddigo.tech${path === '/' ? '/' : path}`
        upsertMeta('name', 'robots', 'index, follow')
        document.title = seo.title
        upsertMeta('name', 'description', seo.description)
        upsertMeta('property', 'og:title', seo.title)
        upsertMeta('property', 'og:description', seo.description)
        upsertMeta('property', 'og:url', url)
        upsertMeta('property', 'og:type', 'website')
        upsertMeta('property', 'og:image', OG_IMAGE)
        // Twitter tags use name= in index.html (and in the prerender
        // replacements); property= here would create duplicate tags
        // alongside the static ones instead of updating them.
        upsertMeta('name', 'twitter:card', 'summary_large_image')
        upsertMeta('name', 'twitter:title', seo.title)
        upsertMeta('name', 'twitter:description', seo.description)
        upsertMeta('property', 'twitter:url', url)
        upsertMeta('name', 'twitter:image', OG_IMAGE)
        upsertCanonical(url)
    }, [location.pathname])
    return null
}

export default RouteSeo
