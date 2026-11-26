import React from 'react'


// F2 — "Rates last checked" stamp.
//
// The stamp shows the date of the most recent real rate re-check. The
// first check happened on 24 Nov 2026; set LAST_RATE_CHECK to the date of
// each new check (and log it on /rate-history the same day). NEVER backdate
// this, and never set it to a date on which no check happened — an empty
// stamp is honest; a fake date is not.

export const LAST_RATE_CHECK: string | null = '24 Nov 2026'

const RateCheckedStamp: React.FC<{ className?: string }> = ({ className }) => {
    if (!LAST_RATE_CHECK) return null

    return (
        <p className={className ?? 'mt-4 text-sm text-slate-500'}>
            Rates last checked: {LAST_RATE_CHECK}.{' '}
            <a href="/rate-history" className="font-semibold underline hover:text-brand-green">
                See the full rate history →
            </a>
        </p>
    )
}

export default RateCheckedStamp
