import { useCallback, useEffect, useRef, useState } from 'react';
import type { Demo } from '../../data/playground';
import type { DeviceInfo } from './useMobileDetect';

export type Phase = 'idle' | 'downloading' | 'preparing' | 'running' | 'loadError' | 'runError' | 'fallback';

type Model = ((input: unknown, options?: object) => Promise<any>) & { dispose?: () => Promise<unknown> };

/**
 * Loads the model of a demo the first time it runs, and reports each step.
 * Models run on the CPU with q8 weights: WebGPU would download the full weights,
 * about four times larger.
 */
export function useDemo(demo: Demo, device: DeviceInfo) {
  const [phase, setPhase] = useState<Phase>('idle');
  const [bytes, setBytes] = useState({ loaded: 0, total: 0 });
  const model = useRef<Model | null>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      model.current?.dispose?.().catch(() => {});
      model.current = null;
    };
  }, []);

  const load = async (): Promise<Model> => {
    if (model.current) return model.current;
    setBytes({ loaded: 0, total: 0 });
    setPhase('downloading');
    const { env, pipeline } = await import('@huggingface/transformers');
    if (device.isIOS) {
      // Threads and the extra cached copy make Safari on iOS run out of memory.
      if (env.backends.onnx.wasm) env.backends.onnx.wasm.numThreads = 1;
      env.useBrowserCache = false;
    }
    const files = new Map<string, { loaded: number; total: number }>();
    const loaded = (await pipeline(demo.task, demo.modelId, {
      device: 'wasm',
      dtype: 'q8',
      progress_callback: (event) => {
        if (!alive.current || event.status !== 'progress') return;
        files.set(event.file, { loaded: event.loaded, total: event.total });
        const sum = { loaded: 0, total: 0 };
        for (const file of files.values()) {
          sum.loaded += file.loaded;
          sum.total += file.total;
        }
        setBytes(sum);
        setPhase(sum.loaded < sum.total ? 'downloading' : 'preparing');
      },
    })) as unknown as Model;
    if (!alive.current) {
      loaded.dispose?.().catch(() => {});
      throw new Error('The demo was closed');
    }
    model.current = loaded;
    return loaded;
  };

  /** Runs a task with the model. The phase always ends in a state the visitor can leave. */
  const run = useCallback(
    async (task: (model: Model) => Promise<void>) => {
      if (!device.canRun(demo.sizeMB)) return setPhase('fallback');
      let step: Phase = 'loadError';
      try {
        const ready = await load();
        step = 'runError';
        setPhase('running');
        await task(ready);
        if (alive.current) setPhase('idle');
      } catch (error) {
        if (!alive.current) return;
        console.error(`${demo.id} demo:`, error);
        setPhase(step);
      }
    },
    [demo, device],
  );

  return { phase, bytes, run, busy: phase === 'downloading' || phase === 'preparing' || phase === 'running' };
}

export type DemoState = ReturnType<typeof useDemo>;
