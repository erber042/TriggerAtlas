// Prozeduraler Web-Audio-Synthesizer fuer den Massage-Timer (keine externen Audiodateien).

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  delaySec = 0,
  volume = 0.14,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

export function playTimerStartCue(muted: boolean): void {
  if (muted) return;
  playTone(528, 0.25, 0, 0.12);
}

export function playTimerHalfwayCue(muted: boolean): void {
  if (muted) return;
  playTone(660, 0.22, 0, 0.11);
  playTone(660, 0.22, 0.26, 0.09);
}

export function playTimerCompleteCue(muted: boolean): void {
  if (muted) return;
  playTone(528, 0.45, 0, 0.14);
  playTone(659.25, 0.5, 0.18, 0.13);
  playTone(783.99, 0.85, 0.36, 0.14);
}
