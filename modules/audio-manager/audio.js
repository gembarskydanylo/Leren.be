// TEST-051 · one audio manager for every lesson sound (words, phrases, listening tasks, Lexi, the right answer after a
// mistake, answer tones). Before it, app.js, the course player, the clock and the diphthong widget each had a player of
// their own, so two sounds could overlap and none of them knew when the browser had blocked autoplay.
//
// What it does:
// · one sound at a time: a new sound stops the previous one (recorded clip or device voice), whoever started it;
// · recorded clips first (the host says which URL a text has), device voice (TTS) otherwise;
// · ONE reused <audio> element: once a tap has started it (unlock), Safari / iOS PWA let it play later sounds that start
//   from a timer, which a new Audio() per word does not get;
// · autoplay blocked (no tap yet: Chrome, Samsung Internet, Safari) → state "blocked", the sound waits; the page shows an
//   «enable sound» button that calls unlock() inside the tap and the waiting sound plays then;
// · speeds 0.7 / 0.85 / 1 (a multiplier of the app's teaching speed), a "playing" state for the indicator, stop();
// · the microphone wins: while it listens, automatic sounds are refused and a playing one is stopped;
// · the page hidden / closed, or a lesson left → stop;
// · settings saved on the device: auto audio, auto-advance, right/wrong tones, speed, Lexi's voice.
// No network, no AI: everything is local. Works without a DOM for the unit tests (node, mocked Audio / speechSynthesis).
(function (root) {
  'use strict';
  const RATES = [0.7, 0.85, 1];
  const PREFS_KEY = 'leren_audio_prefs', AUTO_KEY = 'leren_auto_speech';
  const DEFAULTS = {autoAudio: true, autoAdvance: true, answerSounds: true, rate: 1, lexiVoice: true};
  // 0.1 s of silence: playing it inside a tap unlocks the shared element (iOS needs a real play() from the gesture).
  const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';

  function create(opts = {}) {
    const g = opts.global || root;
    const store = opts.storage || {
      get(k, d) { try { const v = g.localStorage.getItem(k); return v == null ? d : JSON.parse(v) } catch (e) { return d } },
      set(k, v) { try { g.localStorage.setItem(k, JSON.stringify(v)) } catch (e) {} }
    };
    const host = {
      recorded: opts.recorded || (() => null),   // (text, lang) → URL of a recorded clip or null
      voice: opts.voice || null,                 // (utterance, lang) → pick a device voice (app.js keeps its picker)
      ttsLang: opts.ttsLang || (l => ({nl: 'nl-BE', en: 'en-GB', fr: 'fr-BE'})[l] || l),
      recRate: opts.recRate == null ? 0.85 : opts.recRate, // recordings are made at -10 %: 0.85 → about 0.77 of normal speed
      ttsRate: opts.ttsRate == null ? 0.75 : opts.ttsRate,
      noVoice: opts.noVoice || (() => {}),       // (stuck) → tell the learner how to install / restart a voice
      clipFailed: opts.clipFailed || (() => {})  // (url) → the host forgets a missing clip
    };
    let prefs = Object.assign({}, DEFAULTS, store.get(PREFS_KEY, {}) || {});
    prefs.autoAudio = store.get(AUTO_KEY, prefs.autoAudio) !== false; // the old «auto voice» switch stays the source of truth
    if (!RATES.includes(prefs.rate)) prefs.rate = 1;
    const listeners = new Set(), sources = {}; // sources[lang](text) → clip URL (the course player registers en / fr)
    const clipFor = (text, lang) => (sources[lang] && sources[lang](text)) || host.recorded(text, lang) || null;
    let state = {status: 'idle', text: '', kind: '', button: null};
    let token = 0, el = null, unlocked = false, blocked = false, waiting = null, micBusy = false, ttsTok = 0, ctx = null;

    const activated = () => { const a = g.navigator && g.navigator.userActivation; return !a || a.hasBeenActive || unlocked };
    function emit(next) {
      const prevBtn = state.button;
      state = Object.assign({status: 'idle', text: '', kind: '', button: null}, next);
      if (prevBtn && prevBtn !== state.button && prevBtn.classList) { prevBtn.classList.remove('is-speaking'); prevBtn.setAttribute && prevBtn.setAttribute('aria-busy', 'false') }
      if (state.button && state.button.classList) {
        const on = state.status === 'playing';
        state.button.classList.toggle('is-speaking', on); state.button.setAttribute && state.button.setAttribute('aria-busy', String(on));
      }
      for (const f of listeners) { try { f(Object.assign({blocked}, state)) } catch (e) {} }
    }
    function element() {
      if (el) return el;
      if (typeof g.Audio !== 'function') return null;
      el = new g.Audio(); el.preload = 'auto';
      try { el.preservesPitch = true } catch (e) {}
      return el;
    }
    function silenceAll() {
      ++ttsTok;
      try { if (el) { el.onended = el.onerror = el.onplaying = null; el.pause() } } catch (e) {}
      try { g.speechSynthesis && (g.speechSynthesis.speaking || g.speechSynthesis.pending) && g.speechSynthesis.cancel() } catch (e) {}
    }
    let current = null; // the sound being played or waiting for unlock
    function finish(item, how) {
      if (!item || item.finished) return; item.finished = true;
      if (current === item) current = null;
      if (how === 'ended' || how === 'failed') { try { item.onDone && item.onDone(how) } catch (e) {} }
      item.resolve && item.resolve(how);
    }
    function stop(reason = 'stopped') {
      const c = current;
      ++token; waiting = null; silenceAll();
      if (c) finish(c, 'stopped');
      if (state.status !== 'idle') emit({status: 'idle'});
      return reason;
    }
    function markBlocked(item) {
      blocked = true; waiting = item; current = item; ++token; // the waiting sound starts again only from unlock()
      emit({status: 'blocked', text: item.text, kind: item.kind, button: item.button});
    }

    // Device voice. Chrome can hang after a blocked call or a cancel(): if the voice has not started in 2.5 s, cancel and
    // speak once more; if that also stays silent, the device voice is stuck (the learner is told how to restart it).
    function tts(item, my, done) {
      const s = g.speechSynthesis, U = g.SpeechSynthesisUtterance;
      if (!s || !U) { host.noVoice(false); done('failed'); return }
      if (!activated()) { markBlocked(item); return }
      const make = () => {
        const u = new U(String(item.text || ''));
        u.lang = host.ttsLang(item.lang); u.rate = (item.ttsRate || host.ttsRate) * prefs.rate * (item.rate || 1); u.volume = 1;
        if (host.voice) { const ok = host.voice(u, item.lang); if (ok === false) return null }
        return u;
      };
      const first = make(); if (!first) { host.noVoice(false); done('failed'); return }
      const t = ++ttsTok;
      const speak = (u, retried) => {
        let started = false;
        u.onstart = () => { started = true; if (my === token) emit({status: 'playing', text: item.text, kind: item.kind, button: item.button}) };
        u.onend = () => { if (my === token) done('ended') };
        u.onerror = e => {
          if (my !== token) return;
          const err = e && e.error;
          if (err === 'not-allowed') { markBlocked(item); return }
          if (err !== 'interrupted' && err !== 'canceled') host.noVoice(false);
          done(err === 'interrupted' || err === 'canceled' ? 'stopped' : 'failed');
        };
        try { s.resume && s.resume() } catch (e) {}
        s.speak(u);
        if (typeof g.setTimeout === 'function') g.setTimeout(() => {
          if (started || t !== ttsTok || my !== token) return;
          u.onerror = u.onend = u.onstart = null; // the cancelled try must not end the sound
          try { s.cancel() } catch (e) {}
          if (retried) { host.noVoice(true); done('failed'); return }
          const again = make(); if (again) speak(again, true);
        }, 2500);
      };
      if (s.speaking || s.pending) { try { s.cancel() } catch (e) {} g.setTimeout(() => { if (t === ttsTok && my === token) speak(first, false) }, 120) }
      else speak(first, false);
    }

    function clip(item, url, my, done) {
      const a = element(); if (!a) { tts(item, my, done); return }
      a.onplaying = () => { if (my === token) emit({status: 'playing', text: item.text, kind: item.kind, button: item.button}) };
      a.onended = () => { if (my === token) done('ended') };
      a.onerror = () => { if (my !== token) return; host.clipFailed(url); tts(item, my, done) };
      try { a.src = url; a.playbackRate = (item.recRate || host.recRate) * prefs.rate * (item.rate || 1) } catch (e) {}
      let p; try { p = a.play() } catch (e) { p = Promise.reject(e) }
      if (p && p.then) p.then(() => { blocked = false; unlocked = true }, err => {
        if (my !== token) return;
        if (err && err.name === 'NotAllowedError') markBlocked(item);
        else if (err && err.name === 'AbortError') {} // a newer sound took over
        else { host.clipFailed(url); tts(item, my, done) }
      });
    }

    /* play(text, {lang, kind, auto, button, rate, onDone}) → Promise of how it ended:
       'ended' | 'stopped' | 'blocked' (waits for unlock) | 'off' (automatic sound switched off) | 'busy' (microphone) | 'failed'
       kind: word · phrase · listen · lexi · answer (automatic sounds of kind 'lexi' also follow the Lexi voice setting). */
    function start(item) {
      const my = ++token; current = item;
      const done = how => { if (my !== token) return; emit({status: 'idle'}); finish(item, how) };
      const url = clipFor(item.text, item.lang);
      if (url) clip(item, url, my, done); else tts(item, my, done);
    }
    function play(text, o = {}) {
      const item = {text: String(text || '').trim(), lang: o.lang || 'nl', kind: o.kind || 'word', auto: !!o.auto, button: o.button || null, rate: RATES.includes(o.rate) ? o.rate : 1, onDone: o.onDone, recRate: o.recRate, ttsRate: o.ttsRate};
      if (!item.text) return Promise.resolve('failed');
      if (item.auto && (!prefs.autoAudio || (item.kind === 'lexi' && !prefs.lexiVoice))) return Promise.resolve('off');
      if (micBusy && item.auto) return Promise.resolve('busy');
      stop();
      return new Promise(resolve => { item.resolve = resolve; start(item) });
    }

    // Inside a tap: start the shared element with silence, prime the device voice, then play what was waiting.
    function unlock() {
      unlocked = true; blocked = false;
      const a = element();
      if (a && (!state.status || state.status !== 'playing')) { try { a.src = SILENCE; const p = a.play(); p && p.catch && p.catch(() => {}) } catch (e) {} }
      try { const s = g.speechSynthesis, U = g.SpeechSynthesisUtterance; if (s && U && !s.speaking && !waiting) { /* a waiting sound primes the voice itself */ const u = new U(' '); u.volume = 0; s.speak(u) } } catch (e) {}
      try { const C = g.AudioContext || g.webkitAudioContext; if (C && !ctx) ctx = new C(); ctx && ctx.state === 'suspended' && ctx.resume() } catch (e) {}
      const w = waiting; waiting = null;
      if (w && !w.finished) start(w); else emit({status: 'idle'});
      return true;
    }

    // Short right / wrong tones (Web Audio, no files). Quiet, under half a second; only after a tap (unlock).
    function tone(ok) {
      if (!prefs.answerSounds) return false;
      try {
        const C = g.AudioContext || g.webkitAudioContext; if (!C) return false;
        if (!ctx) { if (!activated()) return false; ctx = new C() }
        if (ctx.state === 'suspended') ctx.resume();
        const now = ctx.currentTime, notes = ok ? [[660, 0], [880, 0.09]] : [[330, 0], [262, 0.12]];
        for (const [f, at] of notes) {
          const o = ctx.createOscillator(), v = ctx.createGain();
          o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f;
          v.gain.setValueAtTime(0.0001, now + at); v.gain.exponentialRampToValueAtTime(0.12, now + at + 0.02); v.gain.exponentialRampToValueAtTime(0.0001, now + at + 0.22);
          o.connect(v); v.connect(ctx.destination); o.start(now + at); o.stop(now + at + 0.25);
        }
        return true;
      } catch (e) { return false }
    }

    function set(k, v) {
      if (!(k in DEFAULTS)) return prefs;
      if (k === 'rate') v = RATES.includes(+v) ? +v : 1; else v = !!v;
      prefs[k] = v;
      if (k === 'autoAudio') store.set(AUTO_KEY, v);
      const {autoAudio, ...rest} = prefs; store.set(PREFS_KEY, rest);
      if (k === 'autoAudio' && !v && state.status === 'blocked') stop();
      emit(Object.assign({}, state));
      return Object.assign({}, prefs);
    }
    // Another tab or the settings screen changed a setting.
    function reload() { prefs = Object.assign({}, DEFAULTS, store.get(PREFS_KEY, {}) || {}); prefs.autoAudio = store.get(AUTO_KEY, true) !== false; if (!RATES.includes(prefs.rate)) prefs.rate = 1; return Object.assign({}, prefs) }

    function mic(on) { micBusy = !!on; if (micBusy) stop('mic') }

    if (g.document && g.addEventListener) {
      g.document.addEventListener && g.document.addEventListener('visibilitychange', () => { if (g.document.visibilityState === 'hidden') stop('hidden') });
      g.addEventListener('pagehide', () => stop('hidden'));
      g.addEventListener('storage', e => { if (e && (e.key === PREFS_KEY || e.key === AUTO_KEY)) { reload(); emit(Object.assign({}, state)) } });
    }

    return {
      play, stop, unlock, tone, mic, set, reload,
      get prefs() { return Object.assign({}, prefs) },
      get state() { return Object.assign({blocked}, state) },
      get blocked() { return blocked },
      get unlocked() { return unlocked || activated() },
      subscribe(f) { listeners.add(f); return () => listeners.delete(f) },
      source(lang, fn) { if (typeof fn === 'function') sources[lang] = fn; else delete sources[lang] },
      configure(o) { for (const k in o) if (k in host && o[k] != null) host[k] = o[k] },
      RATES: RATES.slice()
    };
  }

  const api = {create, RATES, DEFAULTS};
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LerenAudioManager = api;
  if (root.document && !root.LerenAudio) root.LerenAudio = create();
})(typeof globalThis !== 'undefined' ? globalThis : this);
