let ctx;
function getCtx() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// variant: 'click' | 'power' | 'beep'
export function playClick(variant = 'click') {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime;

  if (variant === 'power') {
    const osc = c.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(1180, now + 0.09);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.25, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(g).connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.25);
    return;
  }

  if (variant === 'beep') {
    const osc = c.createOscillator();
    osc.type = 'square';
    osc.frequency.value = 1320;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.12, now + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    osc.connect(g).connect(c.destination);
    osc.start(now);
    osc.stop(now + 0.12);
    return;
  }

  // 'click' — tick ngắn (mix oscillator + noise burst rất ngắn)
  const osc = c.createOscillator();
  osc.type = 'triangle';
  osc.frequency.value = 2200;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.1, now + 0.003);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
  osc.connect(g).connect(c.destination);
  osc.start(now);
  osc.stop(now + 0.06);
}
