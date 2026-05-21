import { useEffect, useRef } from 'react';

export function useAudio(src, { playing, volume = 1 } = {}) {
  const ref = useRef(null);

  // init audio once
  useEffect(() => {
    const a = new Audio(src);
    a.loop = true;
    a.preload = 'auto';
    ref.current = a;
    return () => {
      a.pause();
      a.src = '';
      ref.current = null;
    };
  }, [src]);

  // sync play/pause
  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    if (playing) {
      a.play().catch(() => {
        /* autoplay blocked — ignore, next user gesture will work */
      });
    } else {
      a.pause();
      a.currentTime = 0;
    }
  }, [playing]);

  // sync volume
  useEffect(() => {
    const a = ref.current;
    if (a) a.volume = Math.max(0, Math.min(1, volume));
  }, [volume]);
}
