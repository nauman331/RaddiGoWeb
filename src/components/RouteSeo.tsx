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
export const ROUTE_SEO: Record<string, { title: string; description: string }> = {
    '/': {
        title: 'Raddi Rate in Lahore Today per kg (26 Nov 2026) | RaddiGo',
        description:
            'Lahore raddi rate today per kg: newspaper Rs. 80, copper Rs. 1800, iron Rs. 110, plastic Rs. 40, cardboard Rs. 30. Checked 26 Nov 2026 — sort, weigh and compare offers before you sell.',
    },
    '/how-it-works': {
        title: 'How Scrap Selling Works | RaddiGo',
        description:
            'How selling scrap generally works: check the rate, sort and weigh honestly, compare offers, then sell. An informational guide — no booking, no app.',
    },
    '/live-rates': {
        title: 'Live Raddi Rates Lahore Today | Copper 1800, Iron 110/kg',
        description:
            'Live scrap rates in Lahore, checked 26 Nov 2026: copper Rs. 1800/kg, iron Rs. 110/kg, newspaper Rs. 80/kg. Per-kg guide with sorting tips — confirm rate and weight with your buyer.',
    },
    '/safety': {
        title: 'Scrap Handling Safety Tips | RaddiGo',
        description:
            'Safety tips for handling scrap at home: gloves, sorting hazards, electronics and batteries, and heavy lifting.',
    },
    '/get-started': {
        title: 'How to Use This Site | RaddiGo',
        description:
            "How to use RaddiGo's rates and guides: find a material, check its rate, sort it, and compare offers before you sell.",
    },
    '/about': {
        title: 'About RaddiGo | RaddiGo',
        description:
            'RaddiGo is an informational site for Lahore scrap sellers: per-kg rates and recycling guides. It does not offer pickup booking.',
    },
    '/lahore-pickup': {
        title: 'Lahore Scrap Rates per kg | Raddi Wala Near Me – RaddiGo',
        description:
            'Lahore scrap rates per kg and how to find a kabari near you: Misri Shah, Badami Bagh and Bund Road areas, sorting tips and today’s rates.',
    },
    '/business-pickup': {
        title: 'Business Scrap Rates | RaddiGo',
        description:
            'Sorting and rates for shops, offices and warehouses: bulk scrap, material separation, and per-kg rates.',
    },
    '/sell-scrap': {
        title: 'Sell Scrap: Materials & Rates | RaddiGo',
        description:
            'Materials, rates and sorting tips for selling scrap: paper, cardboard, plastic, iron, copper and electronics.',
    },
    '/pricing': {
        title: 'Scrap Pricing in Lahore per kg (26 Nov 2026) | RaddiGo',
        description:
            'How scrap pricing works in Lahore: per-kg rates, what moves the rate, and worked examples. Newspaper 80, plastic 40, iron 110, copper 1800 rupees per kg — indicative only.',
    },
    '/coverage': {
        title: 'Coverage: Lahore Focus | RaddiGo',
        description:
            'RaddiGo focuses on Lahore scrap rates and does not yet publish rates for other cities.',
    },
    '/recycling-guide': {
        title: 'Recycling Guide | RaddiGo',
        description:
            'How to sort scrap properly: paper, cardboard, plastic, metal and electronics recycling explained.',
    },
    '/contact': {
        title: 'Contact RaddiGo | RaddiGo',
        description:
            'Contact RaddiGo by email at hello@raddigo.pk. This site is informational and does not take bookings.',
    },
    '/faq': {
        title: 'Frequently Asked Questions | RaddiGo',
        description:
            'Answers to common questions about scrap rates, materials, sorting, and what this site does and does not offer.',
    },
    '/terms': {
        title: 'Terms of Service | RaddiGo',
        description:
            'Terms for using RaddiGo, an informational scrap-rates and recycling-guide site.',
    },
    '/privacy': {
        title: 'Privacy Policy | RaddiGo',
        description:
            'How RaddiGo handles analytics, cookies, and Google advertising, including opt-outs.',
    },
    '/cookie-policy': {
        title: 'Cookie Policy | RaddiGo',
        description:
            'What cookies this site uses — necessary, analytics and advertising cookies — and how to control them.',
    },
    '/how-scrap-rates-work': {
        title: 'How Scrap Rates Work | RaddiGo',
        description:
            'Why scrap rates change and how to judge an offer: market, material quality, and quantity.',
    },
    '/sort-scrap-at-home': {
        title: 'Sort Scrap at Home | RaddiGo',
        description:
            'A simple home sorting system for paper, plastic, metal and electronics to get fair value.',
    },
    '/materials-recycling-explained': {
        title: 'Materials Recycling Explained | RaddiGo',
        description:
            'Paper, plastic and metal recycling explained: what each material is, how it is recycled, and how to sort it.',
    },
    '/calculator': {
        title: 'Scrap Value Calculator | RaddiGo',
        description:
            'Work out what your scrap is worth: enter the weight of each material and get an estimated total from RaddiGo’s published per-kg Lahore rates. Indicative only — confirm with your buyer.',
    },
    '/updates': {
        title: 'Updates | RaddiGo',
        description:
            'What changed on RaddiGo, and when: new tools, rate checks, and guide updates, each dated on the day the work happened.',
    },
    '/rate-history': {
        title: 'Rate History | RaddiGo',
        description:
            'A public log of every RaddiGo rate check: the date of each check and whether any rate changed.',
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
    '/raddi-wala-near-me': {
        title: 'Raddi Wala Near Me in Lahore – Find a Kabari | RaddiGo',
        description:
            'How to find a raddi wala (kabari) near you in Lahore: mandi areas, what to ask, how rates and weighing work. An informational guide — no booking.',
    },
}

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
        const path = location.pathname
        const seo = ROUTE_SEO[path] ?? ROUTE_SEO['/']
        const url = `https://www.raddigo.tech${path === '/' ? '/' : path}`
        document.title = seo.title
        upsertMeta('name', 'description', seo.description)
        upsertMeta('property', 'og:title', seo.title)
        upsertMeta('property', 'og:description', seo.description)
        upsertMeta('property', 'og:url', url)
        upsertMeta('property', 'twitter:title', seo.title)
        upsertMeta('property', 'twitter:description', seo.description)
        upsertMeta('property', 'twitter:url', url)
        upsertCanonical(url)
    }, [location.pathname])
    return null
}

export default RouteSeo
