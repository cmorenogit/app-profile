import { useEffect, useState } from 'react';

export interface DeviceInfo {
  isIOS: boolean;
  hasCamera: boolean;
  canRun: (sizeMB: number) => boolean;
}

/** Same value on the server and on the first render, so hydration matches. */
const UNKNOWN: DeviceInfo = { isIOS: false, hasCamera: false, canRun: () => true };

function detect(): DeviceInfo {
  const touch = navigator.maxTouchPoints > 0;
  const isIOS =
    touch && (/iPad|iPhone|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel');
  const memoryGB =
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory ??
    (screen.width > 1200 ? 4 : screen.width > 768 ? 3 : 2);
  return {
    isIOS,
    hasCamera: touch && screen.width < 768,
    // Safari on iOS closes the tab near 300 MB, and loading a model peaks at twice its size.
    canRun: (sizeMB) =>
      isIOS ? sizeMB <= 100 : sizeMB < 50 || memoryGB >= 4 || (memoryGB >= 2 && sizeMB < 200),
  };
}

export function useMobileDetect(): DeviceInfo {
  const [info, setInfo] = useState(UNKNOWN);
  useEffect(() => setInfo(detect()), []);
  return info;
}
