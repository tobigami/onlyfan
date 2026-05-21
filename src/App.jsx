import { useCallback, useEffect, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustedBy from './components/TrustedBy.jsx';
import Features from './components/Features.jsx';
import PricingCards from './components/PricingCards.jsx';
import Dashboard from './components/Dashboard.jsx';
import ApiDocs from './components/ApiDocs.jsx';
import StatusPage from './components/StatusPage.jsx';
import Changelog from './components/Changelog.jsx';
import Testimonials from './components/Testimonials.jsx';
import FAQ from './components/FAQ.jsx';
import Footer from './components/Footer.jsx';
import FanRemote from './components/FanRemote.jsx';
import AcRemote from './components/AcRemote.jsx';
import FanVisual from './components/FanVisual.jsx';
import AcVisual from './components/AcVisual.jsx';
import AcUnit from './components/AcUnit.jsx';
import WindParticles from './components/WindParticles.jsx';
import Watermark from './components/Watermark.jsx';
import Paywall from './components/Paywall.jsx';
import VerifyHotModal from './components/VerifyHotModal.jsx';
import MaxBreezeOverlay from './components/MaxBreezeOverlay.jsx';
import { useFanSound } from './hooks/useFanSound.js';
import { useAcSound } from './hooks/useAcSound.js';
import { useKonami } from './hooks/useKonami.js';

const SUB_KEY = 'onlyfan-subscribed';

export default function App() {
  const [fan, setFan] = useState({ on: false, speed: 1, swing: false, silent: false });
  const [ac, setAc] = useState({ on: false, temp: 24, swing: false, silent: false });
  const [subscribed, setSubscribed] = useState(
    () => typeof localStorage !== 'undefined' && localStorage.getItem(SUB_KEY) === '1'
  );
  const [showPaywall, setShowPaywall] = useState(false);
  const [paywallPlan, setPaywallPlan] = useState(null);
  const [showVerify, setShowVerify] = useState(false);
  const [maxBreeze, setMaxBreeze] = useState(false);
  const verifiedRef = useRef(false);
  const pricingClicksRef = useRef(0);

  useEffect(() => {
    localStorage.setItem(SUB_KEY, subscribed ? '1' : '0');
  }, [subscribed]);

  useEffect(() => {
    if (!subscribed) {
      setFan((f) => ({
        ...f,
        speed: f.speed === 3 ? 2 : f.speed,
        swing: false,
        silent: false,
      }));
      setAc((a) => ({
        ...a,
        temp: a.temp < 20 ? 20 : a.temp,
        silent: false,
      }));
    }
  }, [subscribed]);

  // Trigger verify popup ~10s after a free user turns the fan on (parody Cooling Compliance Check)
  useEffect(() => {
    if (!fan.on || subscribed || verifiedRef.current) return;
    const t = setTimeout(() => setShowVerify(true), 10000);
    return () => clearTimeout(t);
  }, [fan.on, subscribed]);

  useFanSound({ on: fan.on && !fan.silent, speed: fan.speed });
  useAcSound({ on: ac.on && !ac.silent, temp: ac.temp });

  const openPaywall = useCallback((plan = null) => {
    setPaywallPlan(plan);
    setShowPaywall(true);
  }, []);
  const anythingOn = fan.on || ac.on;

  // Konami code → unlock everything
  useKonami(() => {
    setSubscribed(true);
    setMaxBreeze(true);
    setTimeout(() => setMaxBreeze(false), 3500);
  });

  // Hidden: click pricing heading 10 times → "Contact our wind specialists"
  const onPricingClickCount = () => {
    pricingClicksRef.current += 1;
    if (pricingClicksRef.current === 10) {
      // eslint-disable-next-line no-alert
      alert('🌀 Contact our wind specialists at: breeze-sales@onlyfans-cooling.fake');
      pricingClicksRef.current = 0;
    }
  };

  return (
    <div className="relative min-h-screen w-full">
      <AcVisual on={ac.on} temp={ac.temp} />
      <AcUnit on={ac.on} temp={ac.temp} swing={ac.swing} />
      <WindParticles on={fan.on} speed={fan.speed} />
      <Watermark show={!subscribed && anythingOn} />

      <Navbar subscribed={subscribed} onOpenPaywall={openPaywall} />

      <main className="relative z-10">
        <Hero onOpenPaywall={openPaywall} />
        <TrustedBy />
        <Features />

        <section id="demo" className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-10 text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-sky-300">
                Live Demo
              </p>
              <h2 className="text-balance text-3xl font-black tracking-tight text-white md:text-5xl">
                Try the platform <span className="gradient-text">right now</span>.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-slate-400">
                Toggle the fan, adjust temperature, swing — all rendered by Neural Wind Engine™.
              </p>
            </div>

            <div className="flex justify-center pb-8">
              <FanVisual
                on={fan.on}
                speed={fan.speed}
                swing={fan.swing}
                subscribed={subscribed}
              />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FanRemote
                fan={fan}
                setFan={setFan}
                subscribed={subscribed}
                openPaywall={openPaywall}
              />
              <AcRemote
                ac={ac}
                setAc={setAc}
                subscribed={subscribed}
                openPaywall={openPaywall}
              />
            </div>
          </div>
        </section>

        <PricingCards
          subscribed={subscribed}
          onOpenPaywall={openPaywall}
          onClickCount={onPricingClickCount}
        />
        <Dashboard />
        <ApiDocs />
        <StatusPage />
        <Changelog />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />

      <Paywall
        open={showPaywall}
        plan={paywallPlan}
        subscribed={subscribed}
        onClose={() => setShowPaywall(false)}
        onSubscribe={() => { setSubscribed(true); setShowPaywall(false); }}
        onUnsubscribe={() => setSubscribed(false)}
      />

      <VerifyHotModal
        open={showVerify}
        onConfirm={() => { verifiedRef.current = true; setShowVerify(false); }}
        onUpgrade={() => { setShowVerify(false); openPaywall(); }}
      />

      <MaxBreezeOverlay show={maxBreeze} />
    </div>
  );
}
