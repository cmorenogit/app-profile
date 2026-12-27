import { useEffect, useRef, useState } from 'react';
import { SPEECH_EXAMPLE } from '../../data/playground';
import { DemoShell, Examples, Result, type DemoProps } from './DemoShell';
import { useDemo } from './useDemo';
import { useMobileDetect } from './useMobileDetect';

const RATE = 16000;
const MAX_SECONDS = 30;

/** Decodes any recording to the 16 kHz mono signal Whisper expects. */
async function decode(url: string): Promise<Float32Array> {
  const context = new AudioContext({ sampleRate: RATE });
  try {
    const response = await fetch(url);
    const audio = await context.decodeAudioData(await response.arrayBuffer());
    const mono = new Float32Array(audio.length);
    for (let channel = 0; channel < audio.numberOfChannels; channel++) {
      audio.getChannelData(channel).forEach((value, i) => {
        mono[i] += value / audio.numberOfChannels;
      });
    }
    return mono;
  } finally {
    await context.close();
  }
}

export function WhisperDemo({ demo, t }: DemoProps) {
  const s = t.whisper;
  const device = useMobileDetect();
  const state = useDemo(demo, device);
  const [audio, setAudio] = useState('');
  const [text, setText] = useState('');
  const [problem, setProblem] = useState('');
  const [seconds, setSeconds] = useState<number | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const recording = seconds !== null;

  useEffect(() => () => URL.revokeObjectURL(audio), [audio]);
  useEffect(
    () => () => {
      if (!recorder.current) return;
      recorder.current.onstop = null;
      recorder.current.stream.getTracks().forEach((track) => track.stop());
    },
    [],
  );
  useEffect(() => {
    if (!recording) return;
    const timer = setInterval(() => setSeconds((value) => (value ?? 0) + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);
  useEffect(() => {
    if (seconds !== null && seconds >= MAX_SECONDS) stop();
  }, [seconds]);

  const transcribe = (url: string) => {
    setAudio(url);
    setText('');
    setProblem('');
    return state.run(async (model) => {
      const output = await model(await decode(url));
      const heard = output.text.trim();
      if (heard && !/^[[(].*[\])]$/.test(heard)) setText(heard);
      else setProblem(s.noSpeech);
    });
  };

  const record = async () => {
    setProblem('');
    setText('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1, echoCancellation: true } });
      const chunks: Blob[] = [];
      const next = new MediaRecorder(stream);
      next.ondataavailable = (e) => chunks.push(e.data);
      next.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        setSeconds(null);
        transcribe(URL.createObjectURL(new Blob(chunks, { type: next.mimeType })));
      };
      next.start();
      recorder.current = next;
      setSeconds(0);
    } catch (error) {
      const name = (error as DOMException).name;
      setProblem(name === 'NotAllowedError' ? s.micDenied : name === 'NotFoundError' ? s.micMissing : s.micError);
    }
  };

  const stop = () => {
    if (recorder.current?.state === 'recording') recorder.current.stop();
  };

  const saved = (
    <Result label={s.result}>
      <audio controls src={SPEECH_EXAMPLE.url} aria-label={s.sample} />
      <p className="lab-answer small" lang="en">{SPEECH_EXAMPLE.text}</p>
    </Result>
  );

  return (
    <DemoShell
      demo={demo}
      t={t}
      state={state}
      how={s.how}
      running={s.running}
      fallback={
        device.isIOS
          ? { reason: s.ios, result: saved }
          : state.phase === 'fallback'
            ? { reason: t.shell.fallback, result: saved }
            : null
      }
    >
      <Examples label={t.shell.example} items={[s.sample]} disabled={state.busy || recording} onPick={() => transcribe(SPEECH_EXAMPLE.url)} />
      <div className="lab-actions">
        <button type="button" className={recording ? 'outline' : 'pill'} disabled={state.busy} onClick={recording ? stop : record}>
          {recording ? s.stop : s.record}
        </button>
        {recording && <span className="lab-recording">{s.recording(seconds)}</span>}
      </div>
      {problem && <p className="lab-error" role="alert">{problem}</p>}
      {audio && !recording && <audio controls src={audio} aria-label={s.audio} />}
      {text && (
        <Result label={s.result}>
          <p className="lab-answer small" lang="en">{text}</p>
        </Result>
      )}
    </DemoShell>
  );
}
