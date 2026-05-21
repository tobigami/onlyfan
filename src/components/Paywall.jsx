import { useEffect, useState } from 'react';
import { playClick } from '../utils/click.js';
import {
  MomoIcon,
  VnpayIcon,
  ZalopayIcon,
  ShopeepayIcon,
  VisaMasterIcon,
} from './PaymentIcons.jsx';

const METHODS = [
  { id: 'momo', label: 'MoMo', sub: 'MoMo Wallet', Icon: MomoIcon },
  { id: 'vnpay', label: 'VNPay', sub: 'VNPay QR', Icon: VnpayIcon },
  { id: 'zalopay', label: 'ZaloPay', sub: 'ZaloPay Wallet', Icon: ZalopayIcon },
  { id: 'shopeepay', label: 'ShopeePay', sub: 'ShopeePay Wallet', Icon: ShopeepayIcon },
  { id: 'card', label: 'Visa / Master', sub: 'International Cards', Icon: VisaMasterIcon },
];

// Default to Pro plan when opened from feature locks (not pricing cards)
const PRO_PLAN = { id: 'pro', name: 'Cool Breeze', price: '$9.99', period: '/month' };

export default function Paywall({ open, plan, subscribed, onClose, onSubscribe, onUnsubscribe }) {
  const activePlan = plan || PRO_PLAN;
  const isEnterprise = activePlan.id === 'enterprise';

  const [step, setStep] = useState('plan'); // plan | method | qr | card
  const [method, setMethod] = useState(null);

  useEffect(() => {
    if (open) {
      setStep('plan');
      setMethod(null);
    }
  }, [open]);

  if (!open) return null;

  const close = () => { playClick('click'); onClose(); };
  const selectMethod = (m) => {
    playClick('beep');
    setMethod(m);
    setStep(m.id === 'card' ? 'card' : 'qr');
  };
  const confirmPaid = () => {
    playClick('power');
    onSubscribe();
  };

  const goBack = () => {
    playClick('click');
    if (step === 'qr' || step === 'card') setStep('method');
    else if (step === 'method') setStep('plan');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="relative bg-gradient-to-br from-sky-500 via-cyan-400 to-emerald-400 px-6 py-6 text-white">
          <button
            onClick={close}
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-lg hover:bg-white/30"
            aria-label="Close"
          >
            ×
          </button>
          {step !== 'plan' && !subscribed && (
            <button
              onClick={goBack}
              className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-lg hover:bg-white/30"
              aria-label="Back"
            >
              ‹
            </button>
          )}
          <div className="text-xs font-bold uppercase tracking-widest opacity-90">
            {activePlan.name}
          </div>
          <h2 className="mt-1 text-2xl font-black md:text-3xl">
            {step === 'plan' && <>Want it cooler? <span className="inline-block animate-pulse">🌀✨</span></>}
            {step === 'method' && 'Choose payment method'}
            {step === 'qr' && `Scan QR · ${method?.label}`}
            {step === 'card' && 'Card payment details'}
          </h2>
          <p className="mt-1 text-sm opacity-90">
            {step === 'plan' && (isEnterprise ? 'Get a custom quote from our wind specialists.' : "Unlock OnlyFans' full airflow power.")}
            {step === 'method' && 'Pick the payment gateway you want to use.'}
            {step === 'qr' && 'Open the app, scan the QR, and confirm the transfer.'}
            {step === 'card' && 'Enter your Visa / Mastercard details.'}
          </p>
        </div>

        <div className="px-6 py-6">
          {step === 'plan' && (
            <PlanStep
              plan={activePlan}
              isEnterprise={isEnterprise}
              subscribed={subscribed}
              onSubscribe={() => { playClick('beep'); setStep('method'); }}
              onUnsubscribe={onUnsubscribe}
            />
          )}
          {step === 'method' && <MethodStep onSelect={selectMethod} />}
          {step === 'qr' && <QrStep method={method} plan={activePlan} onConfirm={confirmPaid} />}
          {step === 'card' && <CardStep plan={activePlan} onConfirm={confirmPaid} />}
        </div>
      </div>
    </div>
  );
}

function PlanStep({ plan, isEnterprise, subscribed, onSubscribe, onUnsubscribe }) {
  if (isEnterprise) {
    return (
      <div className="flex flex-col items-center gap-4 py-2 text-center">
        <div className="text-5xl">🏢</div>
        <p className="text-sm text-slate-600">
          Multi-region cooling, dedicated airflow architect, SOC2 compliant breeze, 99.999% uptime SLA, and custom humidity pipelines.
        </p>
        <p className="text-sm font-semibold text-slate-700">
          Pricing is custom based on your airflow volume and cooling SLA requirements.
        </p>
        <a
          href="mailto:breeze-sales@onlyfans-cooling.fake"
          className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 py-4 text-base font-bold text-white shadow-lg transition hover:brightness-110 active:scale-95 text-center"
        >
          📧 Talk to Sales
        </a>
        <p className="text-[10px] text-slate-400">No real email. Parody only.</p>
      </div>
    );
  }

  return (
    <>
      <ul className="space-y-3 text-sm text-slate-700">
        <li className="flex items-start gap-2">
          <span className="text-emerald-500">✓</span>
          <span><b>Fan Speed 3 + Oscillation™</b> — top speed, 3D swing.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-emerald-500">✓</span>
          <span><b>Fan OFF button</b> — Free plan can only turn on, not off.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-emerald-500">✓</span>
          <span><b>AC &lt; 20°C</b> — drop down to 16°C, bone-chilling cold.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-emerald-500">✓</span>
          <span><b>Silent Mode</b> — mute fan & AC audio when focus is needed.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-emerald-500">✓</span>
          <span><b>60 FPS rendering</b> — smooth fan motion (Free is 30 FPS).</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-emerald-500">✓</span>
          <span>Remove the <i>"Powered by Breeze™"</i> watermark.</span>
        </li>
        <li className="flex items-start gap-2">
          <span className="text-emerald-500">✓</span>
          <span>Cancel anytime (it's parody — costs nothing 😎).</span>
        </li>
      </ul>

      <div className="mt-5 flex items-baseline justify-center gap-1">
        <span className="text-4xl font-black text-slate-900">{plan.price}</span>
        <span className="text-slate-500">{plan.period}</span>
      </div>
      {plan.id === 'pro' && (
        <p className="mt-1 text-center text-xs text-slate-400 line-through">
          $19.99/month — summer sale 50% off
        </p>
      )}

      {subscribed ? (
        <>
          <div className="mt-5 rounded-xl bg-emerald-50 px-4 py-3 text-center text-sm text-emerald-700">
            ✅ You're a <b>Premium Subscriber</b>. Thanks for tipping the fan!
          </div>
          <button
            onClick={() => { playClick('click'); onUnsubscribe(); }}
            className="mt-3 w-full rounded-xl bg-slate-100 py-3 text-sm font-medium text-slate-600 hover:bg-slate-200"
          >
            Cancel subscription
          </button>
        </>
      ) : (
        <button
          onClick={onSubscribe}
          className="mt-5 w-full rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-400 py-4 text-base font-bold text-white shadow-lg transition active:scale-95 hover:brightness-110"
        >
          Subscribe now 🌀
        </button>
      )}

      <p className="mt-3 text-center text-[10px] text-slate-400">
        No real payment. Just for laughs.
      </p>
    </>
  );
}

function MethodStep({ onSelect }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {METHODS.map((m) => {
        const Icon = m.Icon;
        return (
          <button
            key={m.id}
            onClick={() => onSelect(m)}
            className="flex flex-col items-center gap-2 rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:border-sky-400 hover:bg-sky-50 active:scale-95"
          >
            <Icon size={36} />
            <span className="text-sm font-bold text-slate-800">{m.label}</span>
            <span className="text-[10px] text-slate-500">{m.sub}</span>
          </button>
        );
      })}
    </div>
  );
}

function QrStep({ method, plan }) {
  const Icon = method?.Icon;
  return (
    <div className="flex flex-col items-center">
      <div className="rounded-2xl border-4 border-slate-200 bg-white p-3 shadow-inner">
        <img
          src="/qr.png"
          alt={`${method?.label} payment QR`}
          className="h-56 w-56 object-contain"
        />
      </div>

      <div className="mt-3 flex items-center gap-2">
        {Icon && <Icon size={28} />}
        <p className="text-sm font-bold text-slate-800">
          {method?.label} · {plan?.price}{plan?.period}
        </p>
      </div>
      <p className="text-xs text-slate-500">
        Open {method?.label} → scan the QR → confirm the transfer.
      </p>

      <div className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-amber-700">
        <span className="inline-block h-3 w-3 animate-pulse rounded-full bg-amber-500" />
        <span className="text-[12px] font-medium">Waiting for transaction...</span>
      </div>

      <p className="mt-3 text-center text-[10px] text-slate-400">
        Auto-confirms once payment is received. QR is valid for 5 minutes.
      </p>
    </div>
  );
}

function formatCardNumber(v) {
  const digits = v.replace(/\D/g, '').slice(0, 19);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}
function formatExpiry(v) {
  const d = v.replace(/\D/g, '').slice(0, 4);
  if (d.length <= 2) return d;
  return d.slice(0, 2) + '/' + d.slice(2);
}

const SECRET_BYPASS = '14111998';

function CardStep({ plan, onConfirm }) {
  const [number, setNumber] = useState('');
  const [name, setName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const digits = number.replace(/\s/g, '');
  const last4 = digits.slice(-4);
  const brand =
    digits.startsWith('4') ? 'visa'
    : /^(5[1-5]|2[2-7])/.test(digits) ? 'master'
    : '';

  const submit = (e) => {
    e.preventDefault();
    setError('');
    if (digits === SECRET_BYPASS) {
      onConfirm();
      return;
    }
    // fake processing → declined
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setError('Transaction declined by issuing bank. Please verify your details or try another method.');
    }, 1100);
  };

  return (
    <form onSubmit={submit} className="flex flex-col gap-4">
      {/* preview card */}
      <div className="relative h-44 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-800 via-slate-900 to-black p-4 text-white shadow-lg">
        <div className="absolute right-4 top-4 flex items-center gap-1">
          {brand === 'visa' && (
            <span className="rounded bg-white/10 px-2 py-1 text-xs font-black italic tracking-widest">VISA</span>
          )}
          {brand === 'master' && (
            <span className="flex items-center">
              <span className="block h-5 w-5 rounded-full bg-[#eb001b]" />
              <span className="-ml-2 block h-5 w-5 rounded-full bg-[#f79e1b] opacity-90" />
            </span>
          )}
        </div>
        <div className="absolute left-4 top-12 h-8 w-10 rounded bg-gradient-to-br from-amber-300 to-amber-500" />
        <div className="absolute left-4 right-4 top-24 font-mono text-lg tracking-[0.18em]">
          {(number || '•••• •••• •••• ••••').padEnd(19, '•')}
        </div>
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[11px] uppercase tracking-widest">
          <div>
            <div className="opacity-60">Cardholder</div>
            <div className="font-bold">{name || 'JOHN DOE'}</div>
          </div>
          <div>
            <div className="opacity-60">MM/YY</div>
            <div className="font-bold">{expiry || 'MM/YY'}</div>
          </div>
        </div>
      </div>

      <label className="block">
        <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-slate-500">
          Card number
        </span>
        <input
          inputMode="numeric"
          autoComplete="cc-number"
          value={number}
          onChange={(e) => setNumber(formatCardNumber(e.target.value))}
          placeholder="1234 5678 9012 3456"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono tracking-wider outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />
      </label>

      <label className="block">
        <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-slate-500">
          Cardholder name
        </span>
        <input
          autoComplete="cc-name"
          value={name}
          onChange={(e) => setName(e.target.value.toUpperCase())}
          placeholder="JOHN DOE"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="block">
          <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-slate-500">
            Expiry
          </span>
          <input
            inputMode="numeric"
            autoComplete="cc-exp"
            value={expiry}
            onChange={(e) => setExpiry(formatExpiry(e.target.value))}
            placeholder="MM/YY"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-bold uppercase tracking-widest text-slate-500">
            CVC
          </span>
          <input
            inputMode="numeric"
            autoComplete="cc-csc"
            value={cvc}
            onChange={(e) => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
            placeholder="123"
            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 font-mono outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
          />
        </label>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-xs font-medium text-red-700">
          ⚠️ {error}
        </div>
      )}

      <button
        type="submit"
        disabled={processing || digits.length < 1}
        className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 py-4 text-base font-bold text-white shadow-lg transition active:scale-95 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {processing ? (
          <>
            <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Processing...
          </>
        ) : (
          <>🔒 Pay {plan?.price}{plan?.period}</>
        )}
      </button>

      <p className="text-center text-[10px] text-slate-400">
        Card info isn't sent anywhere — it's parody.
        {last4 && ` (card ending in ${last4})`}
      </p>
    </form>
  );
}
