// Synthesized audio-branding: short UI tones and a soft "live" ambient pad.
let ctx: AudioContext | null = null;
function ac() {
  if (typeof window === "undefined") return null;
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  return ctx;
}

export function tone(freq = 660, dur = 0.08, vol = 0.05) {
  const a = ac();
  if (!a) return;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = "sine";
  o.frequency.value = freq;
  g.gain.setValueAtTime(vol, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
  o.connect(g).connect(a.destination);
  o.start();
  o.stop(a.currentTime + dur);
}
export const click = () => tone(880, 0.05, 0.04);
export const navChime = () => { tone(523, 0.12, 0.04); setTimeout(() => tone(784, 0.14, 0.035), 70); };

// Live pad
let pad: { gain: GainNode; oscs: OscillatorNode[]; analyser: AnalyserNode } | null = null;
export function startPad(volume: number) {
  const a = ac();
  if (!a || pad) return pad?.analyser ?? null;
  void a.resume();
  const gain = a.createGain();
  gain.gain.value = volume * 0.08;
  const analyser = a.createAnalyser();
  analyser.fftSize = 64;
  const lfo = a.createOscillator();
  const lfoGain = a.createGain();
  lfo.frequency.value = 0.3;
  lfoGain.gain.value = 0.03;
  lfo.connect(lfoGain).connect(gain.gain);
  const oscs = [220, 277.2, 329.6, 440].map((f, i) => {
    const o = a.createOscillator();
    o.type = i % 2 ? "triangle" : "sine";
    o.frequency.value = f;
    o.detune.value = i * 4;
    o.connect(gain);
    o.start();
    return o;
  });
  lfo.start();
  oscs.push(lfo);
  gain.connect(analyser).connect(a.destination);
  pad = { gain, oscs, analyser };
  return analyser;
}
export function setPadVolume(v: number) { if (pad) pad.gain.gain.value = v * 0.08; }
export function stopPad() {
  if (!pad) return;
  pad.oscs.forEach((o) => o.stop());
  pad.gain.disconnect();
  pad = null;
}
