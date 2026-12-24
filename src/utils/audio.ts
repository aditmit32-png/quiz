let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.06,
  delay = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime + delay);

  gain.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + delay + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime + delay);
  osc.stop(ctx.currentTime + delay + duration + 0.02);
}

export function playSelectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(520, 0.06, 'triangle', 0.04);
}

export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0.06, 0);
  playTone(659.25, 0.14, 'triangle', 0.06, 0.08);
  playTone(783.99, 0.24, 'triangle', 0.07, 0.16);
}

export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(220, 0.18, 'sawtooth', 0.035, 0);
  playTone(175, 0.26, 'sawtooth', 0.035, 0.11);
}

export function playTickSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(880, 0.04, 'sine', 0.025);
}

export function playCompleteSound(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 'triangle', 0.06, 0);
  playTone(659.25, 0.14, 'triangle', 0.06, 0.09);
  playTone(783.99, 0.16, 'triangle', 0.06, 0.18);
  playTone(1046.5, 0.34, 'triangle', 0.07, 0.28);
}
