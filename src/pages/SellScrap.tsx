import React from 'react'
import { NavLink } from 'react-router-dom'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import RateCheckedStamp from '../components/RateCheckedStamp'
import LastUpdated from '../components/LastUpdated'

const materials = [
    { name: 'Kagaz aur akhbar', rate: 'Rs. 80/kg', tip: 'Sookha rakhein, bandh kar dein, aur geele kagaz ko hamesha alag rakhein. Geela kagaz aadhi qeemat bhi nahi deta.' },
    { name: 'Cardboard', rate: 'Rs. 30/kg', tip: 'Dabbe chapte karke dein. Geela cardboard ki qeemat kam hoti hai, is liye usay sookha rakhein.' },
    { name: 'Plastic', rate: 'Rs. 40/kg', tip: 'Botalen alag, patli thelian alag. Saaf plastic ki qeemat mili-juli gandi plastic se behtar milti hai.' },
    { name: 'Loha', rate: 'Rs. 110/kg', tip: 'Tamba se alag rakhein. Lohe mein mila hua tamba aap ka nuqsan hai, buyer ka faida.' },
    { name: 'Tamba', rate: 'Rs. 1800/kg', tip: 'Yeh sab se qeemti material hai. Rate aur wazan dono achhi tarah confirm karein, aur wazan apni aankhon se dekhein.' },
    { name: 'Electronics', rate: 'Rs. 200/kg', tip: 'Battery aur tooti cheezein alag rakhein. Khud kholne ki koshish na karein.' },
]

const SellScrap: React.FC = () => {
    return (
        <div className="bg-white font-sans text-slate-800 antialiased">
            <Navbar />
            <main className="mx-auto max-w-4xl px-6 py-16">
                <h1 className="text-3xl font-heading font-bold text-brand-dark">Ghar se raddi bechne ki rehnumai</h1>
                <p className="mt-4 text-lg text-slate-600">
                    Ghar ki raddi bechne ka asal usool aik hi hai: rate pehle maloom karein, phir sort karein, phir
                    apna hisab khud karein, aur phir buyer se baat karein. Jo seller apna hisab pehle se jaanta hai,
                    usay kam rate par bechna mushkil hota hai. Is page par materials, rates aur aik poora playbook
                    hai, taake aap pehli dafa bhi bech rahe hon to aap ko pata ho ke kya karna hai. Yeh website
                    booking ya pickup nahi karti; yeh maloomat sirf aap ki madad ke liye hai.
                </p>
                <RateCheckedStamp />

                <div className="mt-10 grid gap-6 sm:grid-cols-2">
                    {materials.map((m) => (
                        <div key={m.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm">
                            <h2 className="text-xl font-bold text-brand-dark">{m.name}</h2>
                            <p className="mt-1 font-semibold text-brand-green">{m.rate}</p>
                            <p className="mt-2 text-slate-600">{m.tip}</p>
                        </div>
                    ))}
                </div>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Bechne se pehle 3 kaam</h2>
                <ol className="mt-3 list-decimal space-y-2 pl-6 text-slate-600">
                    <li>Rate dekhein — live rates page par har material ka per-kg rate maujood hai.</li>
                    <li>Sort karein — kagaz sookha, plastic alag, loha alag, tamba alag, electronics alag.</li>
                    <li>Compare karein — ek se zyada buyers se rate poochein, wazan confirm karein, phir faisla karein.</li>
                </ol>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Seller ka playbook: offer kaise parakhein</h2>
                <p className="mt-3 text-slate-600">
                    Achi offer ki pehchan teen cheezon se hoti hai. Pehli, har material ka alag rate bataya gaya ho,
                    aik mila-jula rate nahi. Dusri, har material ka wazan alag alag tola gaya ho, aur wazan aap ne
                    khud dekha ho. Teesri, kul raqam ka hisab saaf ho, jo aap ke apne hisab se milta ho. Agar in
                    teeno mein se koi aik cheez missing ho to ruk jayein aur pooch lein. Jaldi mein faisla karna
                    aksar nuqsan deta hai.
                </p>
                <p className="mt-3 text-slate-600">
                    Aur aik baat yaad rakhein: buyer ka pehla rate aakhri rate nahi hota. Agar aap ke paas sorted,
                    sookha aur saaf material hai to aap ki position mazboot hai. Dusre buyer ka rate poochna aap ka
                    haq hai, aur aik acha buyer is baat se naraz nahi hota.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Ghar mein raddi jama karne ki aadat</h2>
                <p className="mt-3 text-slate-600">
                    Raddi bechna asaan ho jata hai agar ghar mein usay jama karne ki halki si aadat ban jaye. Har
                    material ke liye alag jagah ya bori rakhein — ek kagaz aur akhbar ke liye, ek plastic ke liye,
                    aur ek cardboard ke liye. Hafte mein ek dafa in ko sort kar lein aur geeli ya gandi cheezon ko
                    alag kar dein. Loha aur electronics ko aam waste se door rakhein. Jab dher theek miqdar mein ho
                    jaye to rate dekh kar bech dein. Is tarah ghar saaf rehta hai aur har material ki qeemat bhi
                    saaf samajh aati hai.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Wazan aur hisab kaise karein</h2>
                <p className="mt-3 text-slate-600">
                    Kul raqam ka hisab simple hai: har material ka wazan us ke per-kg rate se zarb dein, phir sab ko
                    jama karein. Masalan, 12 kg akhbar Rs. 80/kg ke hisab se Rs. 960 bante hain, aur 6 kg plastic
                    Rs. 40/kg ke hisab se Rs. 240 — dono mila kar Rs. 1,200. Yeh sirf misaal hai; asal offer material
                    ki condition aur miqdar par depend karti hai. Har material ka wazan alag alag karwayein, taake
                    hisab saaf ho. Rate aur wazan dono confirm karein, phir buyer ki offer se apna hisab mila kar
                    dekhein — agar farq zyada ho to wajah poochein.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Buyer se kya poochein — checklist</h2>
                <p className="mt-3 text-slate-600">
                    Offer milne se pehle in sawalon ke jawab lein. Jo buyer in ke jawab saaf de, us ki offer par
                    bharosa karna asaan hota hai:
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li><strong>Har material ka alag rate kya hai?</strong> Mixed raddi ka aik rate na lein — kagaz, plastic, loha, tamba aur electronics ka rate alag alag poochein.</li>
                    <li><strong>Wazan kaise hoga?</strong> Har material ka wazan alag alag tolwayein, aur tarazu par wazan khud dekh lein.</li>
                    <li><strong>Katt ya katoti to nahi?</strong> Agar kagaz geela ho, loha zang-aluuda ho ya tamba mixed ho to rate mein kya farq hoga — pehle se pooch lein, baad mein nahi.</li>
                    <li><strong>Condition par kya farq parega?</strong> Geela ya mila-jula material hamesha kam qeemat par jata hai, is liye sort kar ke le jayein.</li>
                    <li><strong>Kul raqam ka hisab kya hai?</strong> Har material ka wazan aur rate likh kar kul raqam khud hisab karein, aur buyer ke hisab se mila kar dekhein. Apna hisab pehle se tayyar rakhne ke liye{' '}
                        <NavLink to="/calculator" className="font-semibold text-brand-dark hover:text-brand-green">
                            calculator
                        </NavLink>{' '}
                        istemal kar sakte hain.
                    </li>
                    <li><strong>Payment kab aur kis tareeqe se hogi?</strong> Payment ki shartein material dene se pehle tay kar lein — kab, kis tareeqe se aur kis hisab se.</li>
                    <li><strong>Rate usi din ka hai?</strong> Rate market ke sath badalta hai, is liye bechne wale din ka rate confirm karein.</li>
                </ul>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Aam ghaltiyan</h2>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-600">
                    <li><strong>Geela kagaz ya cardboard dena:</strong> geeli cheezon ki qeemat kam hoti hai, is liye kagaz ko hamesha sookha rakhein.</li>
                    <li><strong>Sab kuch ek hi dher mein mila dena:</strong> mixed raddi ki qeemat alag alag material se kam hoti hai.</li>
                    <li><strong>Tamba ko lohe mein mila dena:</strong> yeh sab se mehngi ghalti hai. Tamba Rs. 1800/kg hai aur loha Rs. 110/kg — aik chhota sa tukra bhi farq dalta hai.</li>
                    <li><strong>Pehli offer par foran maan lena:</strong> do ya teen buyers se rate poochne mein koi harj nahi.</li>
                    <li><strong>Wazan check kiye baghair bech dena:</strong> rate aur wazan dono mila kar kul raqam banti hai, is liye dono confirm karna zaroori hai.</li>
                </ul>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Aam sawalat</h2>
                <p className="mt-3 text-slate-600">
                    <strong>Kya chhoti miqdar bhi bechni chahiye?</strong> Haan, chhoti miqdar bhi qeemti hai, khaas
                    tor par tamba ya electronics — lekin pehle rate aur wazan confirm kar lein.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Battery kahan rakhein?</strong> Battery ko aam scrap se alag rakhein, kabhi kholne ya
                    todne ki koshish na karein, aur tooti battery ko khaali haath se na chhuein.
                </p>
                <p className="mt-3 text-slate-600">
                    <strong>Rate kab check karein?</strong> Bechne se pehle live rates page par rate dekh lein,
                    kyunki rate market ke sath badalta hai — aur buyer se us din ka rate zaroor confirm karein.
                </p>

                <h2 className="mt-10 text-2xl font-bold text-brand-dark">Ghar mein safety ka khayal rakhein</h2>
                <p className="mt-3 text-slate-600">
                    Ghar mein raddi sort karte waqt safety ka khayal rakhein. Bache sirf saaf kagaz aur cardboard
                    sort karne mein madad karein — tez dhaar wala loha, toota sheesha, battery aur purane electronics
                    se unhein door rakhein. Dastane pehnein jab loha ya tooti cheezein uthayein, aur kaam ke baad
                    haath dho lein. Raddi ko sookhi aur hawa-daar jagah par rakhein, aur bhari cheezein neeche rakhein
                    taake girne ka khatra na ho. Battery ko kabhi kholne ya jalane ki koshish na karein.
                </p>

                <LastUpdated />

                <div className="mt-10 flex flex-wrap gap-4">
                    <NavLink
                        to="/calculator"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Calculator istemal karein
                    </NavLink>
                    <NavLink
                        to="/live-rates"
                        className="inline-block rounded-full bg-brand-green px-6 py-3 font-semibold text-white shadow transition hover:brightness-95"
                    >
                        Live rates dekhein
                    </NavLink>
                    <NavLink to="/how-it-works" className="inline-block px-6 py-3 font-semibold text-brand-dark hover:text-brand-green">
                        Bechne ka tareeqa →
                    </NavLink>
                </div>
            </main>
            <Footer />
        </div>
    )
}

export default SellScrap
