import { useEffect, useRef } from 'react';

function makePinkNoise(ctx, seconds = 4) {
  const len = seconds * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }
  return buffer;
}

// Gentle AC sound: low-cutoff pink noise (steady cool airflow) + ultra-light sub-bass branch
// suggesting a unit running in the background, without harsh 60Hz hum.
export function useAcSound({ on, temp }) {
  const ctxRef = useRef(null);
  const nodesRef = useRef(null);

  useEffect(() => {
    if (!on) {
      const n = nodesRef.current;
      if (n) {
        n.airGain.gain.linearRampToValueAtTime(0, n.ctx.currentTime + 0.5);
        n.subGain.gain.linearRampToValueAtTime(0, n.ctx.currentTime + 0.5);
      }
      return;
    }

    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    if (!nodesRef.current) {
      // --- "cool air" branch (pink noise, low cutoff) ---
      const air = ctx.createBufferSource();
      air.buffer = makePinkNoise(ctx, 4);
      air.loop = true;

      const airHp = ctx.createBiquadFilter();
      airHp.type = 'highpass';
      airHp.frequency.value = 120;

      const airLp = ctx.createBiquadFilter();
      airLp.type = 'lowpass';
      airLp.frequency.value = 600;
      airLp.Q.value = 0.3;

      const airGain = ctx.createGain();
      airGain.gain.value = 0;

      air.connect(airHp).connect(airLp).connect(airGain).connect(ctx.destination);
      air.start();

      // --- "background unit" branch (pink noise, very low cutoff ~ rumble) ---
      const sub = ctx.createBufferSource();
      sub.buffer = makePinkNoise(ctx, 4);
      sub.loop = true;

      const subLp = ctx.createBiquadFilter();
      subLp.type = 'lowpass';
      subLp.frequency.value = 140;
      subLp.Q.value = 0.4;

      const subGain = ctx.createGain();
      subGain.gain.value = 0;

      sub.connect(subLp).connect(subGain).connect(ctx.destination);
      sub.start();

      // --- very slow LFO modulating cool-air cutoff so it "breathes" ---
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.12;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 100;
      lfo.connect(lfoGain).connect(airLp.frequency);
      lfo.start();

      nodesRef.current = { ctx, air, sub, airLp, airGain, subGain, lfo };
    }

    const n = nodesRef.current;
    // temp 16..30 → intensity 1..0 (colder = a touch stronger airflow)
    const intensity = Math.max(0, Math.min(1, (30 - temp) / 14));
    const airVol = 0.04 + intensity * 0.07;   // 0.04 - 0.11
    const subVol = 0.02 + intensity * 0.025;  // very subtle, just "present"
    const lp = 500 + intensity * 350;          // 500 - 850 Hz

    const t = ctx.currentTime;
    n.airGain.gain.cancelScheduledValues(t);
    n.airGain.gain.linearRampToValueAtTime(airVol, t + 0.5);
    n.subGain.gain.cancelScheduledValues(t);
    n.subGain.gain.linearRampToValueAtTime(subVol, t + 0.5);
    n.airLp.frequency.linearRampToValueAtTime(lp, t + 0.5);
  }, [on, temp]);

  useEffect(() => {
    return () => {
      const n = nodesRef.current;
      if (n) {
        try { n.air.stop(); n.sub.stop(); n.lfo.stop(); } catch {}
      }
      if (ctxRef.current) ctxRef.current.close();
    };
  }, []);
}
