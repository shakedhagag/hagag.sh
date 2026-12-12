import {
  MoonStarsIcon,
  SpeakerHighIcon,
  SpeakerSlashIcon,
  SunIcon,
} from '@phosphor-icons/react';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  setSoundOn,
  toggleDarkTheme,
  useDarkTheme,
  useSoundOn,
} from '@/lib/preferences';
import { clickKey, warmSound } from '@/lib/sound';

export function SoundButton() {
  const enabled = useSoundOn();

  useEffect(() => {
    if (!enabled) return;
    const id = window.setTimeout(warmSound, 1000);
    return () => window.clearTimeout(id);
  }, [enabled]);

  return (
    <Button
      variant="ghost"
      size="icon-touch"
      className="text-muted-foreground sound-on:text-foreground"
      aria-label="Sound effects"
      aria-pressed={enabled}
      title={enabled ? 'Mute sounds' : 'Enable sounds'}
      onPointerEnter={warmSound}
      onFocus={warmSound}
      onClick={() => {
        setSoundOn(!enabled);
        clickKey();
      }}
    >
      <SpeakerHighIcon className="not-sound-on:hidden" />
      <SpeakerSlashIcon className="sound-on:hidden" />
    </Button>
  );
}

export function ThemeButton() {
  const dark = useDarkTheme();
  return (
    <Button
      variant="ghost"
      size="icon-touch"
      className="palette"
      aria-label="Dark theme"
      aria-pressed={dark}
      title={dark ? 'Switch to Paper' : 'Switch to Solarized Osaka'}
      onClick={() => {
        toggleDarkTheme();
        clickKey();
      }}
    >
      <span className="swatch paper">
        <SunIcon weight="bold" className="size-4" />
      </span>
      <span className="swatch osaka">
        <MoonStarsIcon weight="fill" className="size-4" />
      </span>
    </Button>
  );
}
