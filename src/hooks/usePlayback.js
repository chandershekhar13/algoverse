import { useEffect, useRef, useState } from "react";

export default function usePlayback({ steps, speed, stopOn }) {
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!playing) {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }
    timerRef.current = window.setInterval(() => {
      setIdx((i) => {
        if (i >= steps.length - 1) {
          setPlaying(false);
          return i;
        }
        const next = i + 1;
        if (stopOn && stopOn(steps[next])) {
          setPlaying(false);
          return next;
        }
        return next;
      });
    }, Math.max(10, speed));

    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = null;
    };
  }, [playing, speed, steps, stopOn]);

  const reset = () => { setIdx(0); setPlaying(false); };

  return { idx, setIdx, playing, setPlaying, reset };
}
