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

// Gentle fan sound: pink noise → soft lowpass + very slow LFO (0.15Hz) for natural-feeling breeze.
export function useFanSound({ on, speed }) {
  const ctxRef = useRef(null);
  const nodesRef = useRef(null);

  useEffect(() => {
    if (!on) {
      const n = nodesRef.current;
      if (n) n.gain.gain.linearRampToValueAtTime(0, n.ctx.currentTime + 0.4);
      return;
    }

    if (!ctxRef.current) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const ctx = ctxRef.current;
    if (ctx.state === 'suspended') ctx.resume();

    if (!nodesRef.current) {
      const noise = ctx.createBufferSource();
      noise.buffer = makePinkNoise(ctx, 4);
      noise.loop = true;

      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 90;
      hp.Q.value = 0.3;

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 700;
      lp.Q.value = 0.3;

      // Very slow LFO so the breeze "breathes" without becoming a rhythmic hum
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.15;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 120;
      lfo.connect(lfoGain).connect(lp.frequency);

      const gain = ctx.createGain();
      gain.gain.value = 0;

      noise.connect(hp).connect(lp).connect(gain).connect(ctx.destination);
      noise.start();
      lfo.start();

      nodesRef.current = { ctx, noise, hp, lp, lfo, lfoGain, gain };
    }

    const n = nodesRef.current;
    const speedMap = {
      1: { vol: 0.05, lp: 550 },
      2: { vol: 0.08, lp: 750 },
      3: { vol: 0.12, lp: 1000 },
    };
    const s = speedMap[speed] ?? speedMap[1];
    const t = ctx.currentTime;
    n.gain.gain.cancelScheduledValues(t);
    n.gain.gain.linearRampToValueAtTime(s.vol, t + 0.5);
    n.lp.frequency.linearRampToValueAtTime(s.lp, t + 0.5);
  }, [on, speed]);

  useEffect(() => {
    return () => {
      const n = nodesRef.current;
      if (n) {
        try { n.noise.stop(); n.lfo.stop(); } catch {}
      }
      if (ctxRef.current) ctxRef.current.close();
    };
  }, []);
}
