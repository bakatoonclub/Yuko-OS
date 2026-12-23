// Keep the requested cadence on displays whose refresh rate is not a multiple of it.
export function framePacer() {
  let rate = 0;
  let due = 0;
  return {
    reset() { rate = 0; due = 0; },
    ready(now, fps) {
      if (!fps) { rate = 0; return true; }
      const period = 1000 / fps;
      if (fps !== rate || now - due >= period * 2) {
        rate = fps;
        due = now + period;
        return true;
      }
      if (now + .35 < due) return false;
      due += period;
      if (due < now) due = now + period;
      return true;
    },
  };
}

export function frameLimit(adaptive, requested, deviceLimit, emergency) {
  return Math.min(adaptive || Infinity, requested || Infinity, deviceLimit || Infinity, emergency || Infinity);
}
