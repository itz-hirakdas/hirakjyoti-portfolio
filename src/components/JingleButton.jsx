import React, { useEffect, useRef, useState } from 'react';

const NOTES = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 };
const TUNE = 'E1 E1 E2 E1 E1 E2 E1 G1 C1 D1 E4 F1 F1 F1 F1 F1 E1 E1 E1 E1 D1 D1 E1 D2 G2'.split(' ');

export default function JingleButton() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  const stop = () => {
    clearTimeout(timerRef.current);
    if (audioRef.current) audioRef.current.close();
    audioRef.current = null;
    setPlaying(false);
  };

  const play = () => {
    if (audioRef.current) return stop();
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const audio = new AudioContextClass();
    audioRef.current = audio;
    let time = audio.currentTime + 0.05;

    TUNE.forEach(note => {
      const duration = Number(note[1]) * 0.24;
      [[1, 0.18], [3, 0.04]].forEach(([multiple, volume]) => {
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.frequency.value = NOTES[note[0]] * multiple;
        gain.gain.setValueAtTime(volume, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + duration);
        oscillator.connect(gain).connect(audio.destination);
        oscillator.start(time);
        oscillator.stop(time + duration);
      });
      time += duration;
    });

    setPlaying(true);
    timerRef.current = setTimeout(stop, (time - audio.currentTime) * 1000 + 200);
  };

  useEffect(() => () => {
    clearTimeout(timerRef.current);
    if (audioRef.current) audioRef.current.close();
  }, []);

  return (
    <button id="bells" type="button" aria-pressed={playing} onClick={play}>
      <i aria-hidden="true">🔔</i> {playing ? ' Stop music' : ' Play Jingle Bells'}
    </button>
  );
}
