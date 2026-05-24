import { Note } from 'tonal';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) audioCtx = new AudioContext();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

export type GuitarType = 'acoustic' | 'electric';

export function playGuitarNote(noteWithOctave: string, type: GuitarType = 'acoustic'): void {
  const freq = Note.freq(noteWithOctave);
  if (!freq) return;

  const ctx = getAudioContext();
  const sampleRate = ctx.sampleRate;
  const duration = type === 'electric' ? 4.5 : 3.5;
  const numSamples = Math.ceil(duration * sampleRate);
  const period = Math.round(sampleRate / freq);

  const samples = new Float32Array(numSamples);

  // プラック励起（ランダムノイズ）
  for (let i = 0; i < period; i++) {
    samples[i] = Math.random() * 2 - 1;
  }

  // Karplus-Strong: エレキは減衰を遅くして長いサステインを実現
  const damping = type === 'electric' ? 0.4993 : 0.4985;
  for (let i = period; i < numSamples; i++) {
    samples[i] = damping * (samples[i - period] + samples[i - period + 1]);
  }

  // エレキ: ソフトクリッピングでオーバードライブ感を付加
  if (type === 'electric') {
    const drive = 4.0;
    for (let i = 0; i < numSamples; i++) {
      samples[i] = Math.tanh(samples[i] * drive) * 0.65;
    }
  }

  // フェードアウト
  const fadeStart = Math.floor(numSamples * 0.80);
  for (let i = fadeStart; i < numSamples; i++) {
    samples[i] *= 1 - (i - fadeStart) / (numSamples - fadeStart);
  }

  const audioBuffer = ctx.createBuffer(1, numSamples, sampleRate);
  audioBuffer.copyToChannel(samples, 0);

  const source = ctx.createBufferSource();
  source.buffer = audioBuffer;

  const gain = ctx.createGain();
  gain.gain.value = type === 'electric' ? 0.7 : 0.75;

  if (type === 'electric') {
    // キャビネットシミュレーション（アンプスピーカーの周波数特性）
    const loBoost = ctx.createBiquadFilter();
    loBoost.type = 'lowshelf';
    loBoost.frequency.value = 250;
    loBoost.gain.value = -3;

    const midPresence = ctx.createBiquadFilter();
    midPresence.type = 'peaking';
    midPresence.frequency.value = 1800;
    midPresence.gain.value = 5;
    midPresence.Q.value = 0.9;

    const hiCut = ctx.createBiquadFilter();
    hiCut.type = 'lowpass';
    hiCut.frequency.value = 5500;
    hiCut.Q.value = 0.5;

    source.connect(loBoost);
    loBoost.connect(midPresence);
    midPresence.connect(hiCut);
    hiCut.connect(gain);
  } else {
    source.connect(gain);
  }

  gain.connect(ctx.destination);
  source.start();
}
