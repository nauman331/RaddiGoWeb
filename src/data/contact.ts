// Contact details for RaddiGo.
// WhatsApp number for the "Sell your scrap" button, in international format
// without '+'. Confirmed by the owner on 28 Nov 2026 (03027731120).
export const WHATSAPP_NUMBER = '923027731120'

export const CONTACT_EMAIL = 'hello@raddigo.pk'

/** WhatsApp deep link for a seller enquiry. `material` prefills the message, e.g. 'Iron'. */
export function sellScrapWhatsAppUrl(material?: string): string {
    const text = material
        ? `Assalam-o-Alaikum, main apna ${material} scrap bechna chahta hoon. Andazan wazan: ___ kg, area: ___`
        : 'Assalam-o-Alaikum, main apna scrap bechna chahta hoon. Material: ___, andazan wazan: ___ kg, area: ___'
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}
