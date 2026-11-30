import './index.css'
import React, { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import RouteSeo from './components/RouteSeo'

const Home = lazy(() => import('./pages/Home'))
const HowItWorks = lazy(() => import('./pages/HowItWorks'))
const LiveRates = lazy(() => import('./pages/LiveRates'))
const Safety = lazy(() => import('./pages/Safety'))
const GetStarted = lazy(() => import('./pages/GetStarted'))
const About = lazy(() => import('./pages/About'))
const LahorePickup = lazy(() => import('./pages/LahorePickup'))
const BusinessPickup = lazy(() => import('./pages/BusinessPickup'))
const SellScrap = lazy(() => import('./pages/SellScrap'))
const Pricing = lazy(() => import('./pages/Pricing'))
const Coverage = lazy(() => import('./pages/Coverage'))
const RecyclingGuide = lazy(() => import('./pages/RecyclingGuide'))
const Contact = lazy(() => import('./pages/Contact'))
const FAQPage = lazy(() => import('./pages/FAQPage'))
const Terms = lazy(() => import('./pages/Terms'))
const Privacy = lazy(() => import('./pages/Privacy'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'))
const HowScrapRatesWork = lazy(() => import('./pages/HowScrapRatesWork'))
const SortScrapAtHome = lazy(() => import('./pages/SortScrapAtHome'))
const MaterialsRecyclingExplained = lazy(() => import('./pages/MaterialsRecyclingExplained'))
const WeighingTips = lazy(() => import('./pages/WeighingTips'))
const FairScrapPrice = lazy(() => import('./pages/FairScrapPrice'))
const Calculator = lazy(() => import('./pages/Calculator'))
const Updates = lazy(() => import('./pages/Updates'))
const RateHistory = lazy(() => import('./pages/RateHistory'))
const CopperRate = lazy(() => import('./pages/CopperRate'))
const IronRate = lazy(() => import('./pages/IronRate'))
const NewspaperRate = lazy(() => import('./pages/NewspaperRate'))
const PlasticRate = lazy(() => import('./pages/PlasticRate'))
const CardboardRate = lazy(() => import('./pages/CardboardRate'))
const ElectronicsRate = lazy(() => import('./pages/ElectronicsRate'))
const BrassRate = lazy(() => import('./pages/BrassRate'))
const AluminiumRate = lazy(() => import('./pages/AluminiumRate'))
const BatteryRate = lazy(() => import('./pages/BatteryRate'))
const RaddiWalaNearMe = lazy(() => import('./pages/RaddiWalaNearMe'))
const NotFound = lazy(() => import('./pages/NotFound'))

const App: React.FC = () => {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-600">Loading...</div>}>
      <RouteSeo />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/how-it-works' element={<HowItWorks />} />
        <Route path='/live-rates' element={<LiveRates />} />
        <Route path='/safety' element={<Safety />} />
        <Route path='/get-started' element={<GetStarted />} />
        <Route path='/about' element={<About />} />
        <Route path='/lahore-pickup' element={<LahorePickup />} />
        <Route path='/business-pickup' element={<BusinessPickup />} />
        <Route path='/sell-scrap' element={<SellScrap />} />
        <Route path='/pricing' element={<Pricing />} />
        <Route path='/coverage' element={<Coverage />} />
        <Route path='/recycling-guide' element={<RecyclingGuide />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/faq' element={<FAQPage />} />
        <Route path='/terms' element={<Terms />} />
        <Route path='/privacy' element={<Privacy />} />
        <Route path='/cookie-policy' element={<CookiePolicy />} />
        <Route path='/how-scrap-rates-work' element={<HowScrapRatesWork />} />
        <Route path='/sort-scrap-at-home' element={<SortScrapAtHome />} />
        <Route path='/materials-recycling-explained' element={<MaterialsRecyclingExplained />} />
        <Route path='/scrap-weighing-tips' element={<WeighingTips />} />
        <Route path='/fair-scrap-price' element={<FairScrapPrice />} />
        <Route path='/calculator' element={<Calculator />} />
        <Route path='/updates' element={<Updates />} />
        <Route path='/rate-history' element={<RateHistory />} />
        <Route path='/copper-rate-lahore' element={<CopperRate />} />
        <Route path='/iron-rate-lahore' element={<IronRate />} />
        <Route path='/newspaper-rate-lahore' element={<NewspaperRate />} />
        <Route path='/plastic-rate-lahore' element={<PlasticRate />} />
        <Route path='/cardboard-rate-lahore' element={<CardboardRate />} />
        <Route path='/electronics-rate-lahore' element={<ElectronicsRate />} />
        <Route path='/brass-rate-lahore' element={<BrassRate />} />
        <Route path='/aluminium-rate-lahore' element={<AluminiumRate />} />
        <Route path='/battery-rate-lahore' element={<BatteryRate />} />
        <Route path='/raddi-wala-near-me' element={<RaddiWalaNearMe />} />
        <Route path='*' element={<NotFound />} />
      </Routes>
    </Suspense>
  )
}

export default App