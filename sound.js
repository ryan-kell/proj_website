// Synthesized TV sounds using the Web Audio API — no audio files needed.
// Browsers only allow audio after the visitor interacts, so nothing is created
// until the power button (or a key) is pressed.

const Sound = (() => {
  const MODES = ['stereo', 'mono', 'mute'];
  let ctx, master, noiseBuffer;

  // Stereo unless the visitor picked something else with the `sound` command.
  let mode = 'stereo';
  try {
    const saved = localStorage.getItem('sound');
    if (MODES.includes(saved)) mode = saved;
  } catch {}

  function init() {
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.channelCountMode = 'explicit';
      master.connect(ctx.destination);

      noiseBuffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      applyMode();
    }
    if (ctx.state === 'suspended') ctx.resume();
  }

  // Mono really is mono: the master bus downmixes to one channel.
  function applyMode() {
    if (!master) return;
    master.gain.value = mode === 'mute' ? 0 : 0.6;
    master.channelCount = mode === 'mono' ? 1 : 2;
  }

  function setMode(next) {
    if (!MODES.includes(next)) return false;
    mode = next;
    applyMode();
    try { localStorage.setItem('sound', next); } catch {}
    return true;
  }

  // Connect a source through its own gain and pan to the master bus.
  function route(node, pan = 0) {
    const gain = ctx.createGain();
    const panner = ctx.createStereoPanner();
    panner.pan.value = pan;
    node.connect(gain).connect(panner).connect(master);
    return gain.gain;
  }

  function noiseSource(type, freq) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    src.connect(filter);
    return { src, filter };
  }

  // Relay thunk followed by the "boing" hum of the degaussing coil.
  function powerOn() {
    init();
    const t = ctx.currentTime;

    const thunk = ctx.createOscillator();
    thunk.frequency.setValueAtTime(120, t);
    thunk.frequency.exponentialRampToValueAtTime(40, t + 0.15);
    const thunkGain = route(thunk);
    thunkGain.setValueAtTime(0.5, t);
    thunkGain.exponentialRampToValueAtTime(0.001, t + 0.25);
    thunk.start(t);
    thunk.stop(t + 0.3);

    const hum = ctx.createOscillator();
    hum.type = 'sawtooth';
    hum.frequency.value = 60;
    const lowpass = ctx.createBiquadFilter();
    lowpass.frequency.value = 500;
    hum.connect(lowpass);
    const humGain = route(lowpass);
    humGain.setValueAtTime(0.001, t);
    humGain.exponentialRampToValueAtTime(0.25, t + 0.15);
    humGain.exponentialRampToValueAtTime(0.001, t + 2);
    hum.start(t);
    hum.stop(t + 2.1);
  }

  function blip(freq = 1000) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.value = freq;
    const gain = route(osc);
    gain.setValueAtTime(0.06, t);
    gain.exponentialRampToValueAtTime(0.001, t + 0.08);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  // Short filtered noise burst with a fast exponential decay.
  function tick(t, type, freq, q, level, decay, pan) {
    const { src, filter } = noiseSource(type, freq);
    filter.Q.value = q;
    const gain = route(filter, pan);
    gain.setValueAtTime(level, t);
    gain.exponentialRampToValueAtTime(0.001, t + decay);
    src.start(t, Math.random() * 1.9, decay + 0.01);
  }

  // Short sine "ping" for the resonance of the switch housing or keycap.
  function ping(t, freq, level, decay, pan) {
    const osc = ctx.createOscillator();
    osc.frequency.value = freq;
    const gain = route(osc, pan);
    gain.setValueAtTime(level, t);
    gain.exponentialRampToValueAtTime(0.001, t + decay);
    osc.start(t);
    osc.stop(t + decay + 0.01);
  }

  // Clicky mechanical switch: a sharp click as the switch actuates, then the keycap
  // bottoming out a few milliseconds later. Big keys (space, enter, backspace) are
  // deeper, like a stabilized keycap. Every press is slightly varied so typing
  // doesn't sound like a loop, and panned randomly in stereo.
  function click(big = false) {
    if (mode !== 'stereo' && mode !== 'mono') return;
    init();
    const t = ctx.currentTime;
    const vary = () => 0.85 + Math.random() * 0.3;
    const pan = mode === 'stereo' ? Math.random() * 0.8 - 0.4 : 0;

    tick(t, 'bandpass', 4200 * vary(), 1.5, 0.5, 0.012, pan);
    ping(t, 3800 * vary(), 0.06, 0.02, pan);

    const bottom = t + 0.012 + Math.random() * 0.01;
    tick(bottom, 'lowpass', (big ? 700 : 1400) * vary(), 1, big ? 0.6 : 0.4, big ? 0.06 : 0.035, pan);
    ping(bottom, (big ? 140 : 260) * vary(), big ? 0.25 : 0.15, big ? 0.07 : 0.04, pan);
  }

  // Quieter, higher click as the key springs back up.
  function release() {
    if (!ctx || (mode !== 'stereo' && mode !== 'mono')) return;
    const pan = mode === 'stereo' ? Math.random() * 0.6 - 0.3 : 0;
    tick(ctx.currentTime, 'bandpass', 5000 + Math.random() * 1000, 2, 0.12, 0.01, pan);
  }

  return {
    MODES,
    powerOn,
    blip,
    click,
    release,
    setMode,
    getMode: () => mode,
  };
})();
