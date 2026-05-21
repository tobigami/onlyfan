import { useEffect } from 'react';

const CODE = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];

export function useKonami(onUnlock) {
  useEffect(() => {
    let buffer = [];
    const handler = (e) => {
      buffer.push(e.key);
      if (buffer.length > CODE.length) buffer.shift();
      if (buffer.length === CODE.length && CODE.every((k, i) => k.toLowerCase() === buffer[i].toLowerCase())) {
        buffer = [];
        onUnlock();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onUnlock]);
}
