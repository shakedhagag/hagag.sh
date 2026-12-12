import { load, press, release, setPath } from 'button-sounds';
import { isSoundOn } from './preferences';

const SOUND = 'hi75-soft';
setPath('/');

/**
 * Fetches the player and the sample. A press issued before they arrive is
 * queued with its release, so both would play late and at once: call this
 * as soon as a sound is likely (sound restored on, or the toggle hovered).
 */
export function warmSound() {
  load(SOUND);
}

export function pressKey() {
  if (isSoundOn()) press(SOUND, { volume: 0.32 });
}

export function releaseKey() {
  if (isSoundOn()) release(SOUND, { volume: 0.22 });
}

export function clickKey() {
  if (!isSoundOn()) return;
  pressKey();
  window.setTimeout(releaseKey, 65);
}
