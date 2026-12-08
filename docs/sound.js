"use strict";

globalThis.sceneSound = (() => {
  const preference = "course-career-starlight.sound";
  const sceneLevels = {intro: .76, story: .46, match: .22, scanner: .09, depth: .06, technical: 0};
  const cues = {
    warmHover: {tones: [[0, .32, 392, .078, "triangle"], [.025, .3, 525, .024]]},
    coolHover: {air: [[0, .095, 1820, .049]], tones: [[0, .22, 587.33, .042], [.013, .35, 879, .022]]},
    warm: {air: [[0, .9, 450, .115]], tones: [[.09, .54, 146.83, .075]]},
    cool: {air: [[0, .82, 590, .103]], tones: [[.11, .51, 196, .052]]},
    select: {air: [[0, .09, 510, .13]], tones: [[0, .13, 218, .063]]},
    covered: {air: [[0, .09, 510, .1]], tones: [[.04, .3, 293.66, .057], [.12, .44, 440, .044]]},
    arrival: {tones: [[0, .74, 493.88, .077], [.12, .9, 739.99, .028]]},
    paper: {air: [[0, .25, 1630, .17], [.11, .24, 1050, .084]]},
    change: {air: [[0, .31, 535, .08]]},
    finish: {tones: [[0, .2, 329.63, .085], [.16, .51, 523.25, .062]]},
  };
  let enabled = true;
  let context;
  let master;
  let ambience;
  let effects;
  let film;
  let texture;
  let scene = "intro";
  let storyPlaying = false;
  const filmSources = new Set();
  let unlocking;
  let lastCueTime = -Infinity;
  let lastHoverTime = -Infinity;
  let generation = 0;

  try {
    enabled = localStorage.getItem(preference) !== "off";
  } catch {
    // Use the default when storage is unavailable.
  }

  function isPlaying() {
    return enabled && context?.state === "running" && !document.hidden;
  }

  function ramp(gain, target, seconds) {
    const now = context.currentTime;
    gain.cancelScheduledValues(now);
    gain.setTargetAtTime(target, now, seconds);
  }

  function refreshMix() {
    if (context) {
      const sceneLevel = sceneLevels[scene] ?? 0;
      ramp(master.gain, enabled && !document.hidden ? .7 : 0, .11);
      ramp(ambience.gain, sceneLevel * (scene === "story" && !storyPlaying ? .54 : 1), .5);
      ramp(film.gain, storyPlaying ? 1 : 0, .055);
    }
    document.dispatchEvent(new Event("scene-sound-change"));
  }

  function oscillator(hertz, type = "sine") {
    const source = context.createOscillator();
    source.type = type;
    source.frequency.value = hertz;
    return source;
  }

  function swell(source, destination, level, depth, hertz, route = source) {
    const gain = context.createGain();
    gain.gain.value = level;
    const modulation = context.createGain();
    modulation.gain.value = depth;
    const tide = oscillator(hertz);
    tide.connect(modulation);
    modulation.connect(gain.gain);
    route.connect(gain);
    gain.connect(destination);
    tide.start();
    source.start();
  }

  function prepare(AudioContext) {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0;
    ambience = context.createGain();
    ambience.gain.value = 0;
    effects = context.createGain();
    film = context.createGain();
    film.gain.value = 0;
    ambience.connect(master);
    effects.connect(master);
    film.connect(effects);
    const limiter = context.createDynamicsCompressor();
    limiter.threshold.value = -20;
    limiter.ratio.value = 4;
    limiter.attack.value = .01;
    limiter.release.value = .22;
    master.connect(limiter);
    limiter.connect(context.destination);

    texture = context.createBuffer(1, Math.ceil(context.sampleRate * 4.3), context.sampleRate);
    const samples = texture.getChannelData(0);
    let seed = 5489;
    for (let index = 0; index < samples.length; index++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      samples[index] = seed / 2147483648 - 1;
    }

    const air = context.createBufferSource();
    air.buffer = texture;
    air.loop = true;
    const offshore = context.createBiquadFilter();
    offshore.type = "lowpass";
    offshore.frequency.value = 315;
    offshore.Q.value = .25;
    air.connect(offshore);
    swell(air, ambience, .39, .28, .078, offshore);

    swell(oscillator(73.42), ambience, .045, .018, .048);
    swell(oscillator(146.83), ambience, .043, .032, .061);
    swell(oscillator(220.15), ambience, .029, .024, .053);
    swell(oscillator(329.63), ambience, .017, .015, .042);

    const upper = oscillator(587.33);
    const upperGain = context.createGain();
    upperGain.gain.value = 0;
    const slow = oscillator(.054);
    const peak = context.createWaveShaper();
    peak.curve = Float32Array.from({length: 128}, (_, index) =>
      .035 * Math.max(0, (index / 127 - .91) / .09) ** 2);
    slow.connect(peak);
    peak.connect(upperGain.gain);
    upper.connect(upperGain);
    upperGain.connect(ambience);
    slow.start();
    upper.start();
    context.addEventListener("statechange", refreshMix);
  }

  function unlock(fromGesture = false) {
    if (!enabled || document.hidden) return;
    const AudioContext = globalThis.AudioContext ?? globalThis.webkitAudioContext;
    if (!AudioContext) return;
    try {
      if (!context) {
        prepare(AudioContext);
        refreshMix();
      }
      if (context.state === "running") return;
      // A blocked autoplay attempt can stay pending until a trusted gesture.
      if (unlocking && !fromGesture) return;
      const attempt = context.resume().then(refreshMix).catch(() => {}).finally(() => {
        if (unlocking === attempt) unlocking = undefined;
      });
      unlocking = attempt;
    } catch {
      // The site remains usable without sound.
    }
  }

  function setEnabled(value) {
    enabled = value;
    generation++;
    try {
      localStorage.setItem(preference, value ? "on" : "off");
    } catch {
      // Keep the preference in memory if storage is unavailable.
    }
    if (enabled) unlock(true);
    refreshMix();
  }

  function voice(source, route, start, duration, strength, attack, destination) {
    const gain = context.createGain();
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.linearRampToValueAtTime(strength, start + attack);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    route.connect(gain);
    gain.connect(destination);
    if (destination === film) filmSources.add(source);
    source.start(start);
    source.stop(start + duration);
    source.onended = () => {
      filmSources.delete(source);
      source.disconnect();
      if (route !== source) route.disconnect();
      gain.disconnect();
    };
  }

  function play(cue, step = 1) {
    if (!enabled || !context || document.hidden) return;
    if (context.state !== "running") {
      const revision = generation;
      unlocking?.then(() => {
        if (revision === generation && context.state === "running") play(cue, step);
      });
      return;
    }
    const now = context.currentTime;
    const hover = cue === "warmHover" || cue === "coolHover";
    if (now - lastCueTime < .09 || (hover && now - lastHoverTime < .43)) return;
    if (cue === "arrival" && !storyPlaying) return;
    lastCueTime = now;
    if (hover) lastHoverTime = now;
    const destination = cue === "arrival" ? film : effects;
    const sound = cue === "dial"
      ? {tones: [[0, .16, [233.08, 261.63, 293.66, 329.63, 349.23][step - 1] ?? 293.66, .071]]}
      : cues[cue] ?? cues.select;
    for (const [delay, duration, frequency, strength, wave] of sound.tones ?? []) {
      const tone = oscillator(frequency, wave);
      voice(tone, tone, now + delay, duration, strength, .018, destination);
    }
    for (const [delay, duration, frequency, strength] of sound.air ?? []) {
      const start = now + delay;
      const noise = context.createBufferSource();
      noise.buffer = texture;
      const filter = context.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = .58;
      filter.frequency.setValueAtTime(frequency, start);
      filter.frequency.exponentialRampToValueAtTime(frequency * .58, start + duration);
      noise.connect(filter);
      voice(noise, filter, start, duration, strength, Math.min(.085, duration * .24), destination);
    }
  }

  document.addEventListener("visibilitychange", () => {
    generation++;
    refreshMix();
    if (!context) return;
    if (document.hidden) context.suspend().catch(() => {});
    else unlock();
  });

  return {
    isPlaying,
    setEnabled,
    unlock,
    play,
    setScene(next) { scene = next; generation++; refreshMix(); },
    setStoryPlaying(playing) {
      storyPlaying = playing;
      if (!playing && context) {
        for (const source of filmSources) source.stop(context.currentTime + .065);
        filmSources.clear();
      }
      refreshMix();
    },
  };
})();
