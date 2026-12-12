import { XIcon } from '@phosphor-icons/react';
import { Link } from '@tanstack/react-router';
import { useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { SoundButton } from '@/components/preference-toggles';
import { Button } from '@/components/ui/button';
import { clickKey } from '@/lib/sound';

type Hand = {
  side: 'left' | 'right';
  rows: ReadonlyArray<ReadonlyArray<string>>;
  thumbs: readonly [string, string];
};

const hands: ReadonlyArray<Hand> = [
  {
    side: 'left',
    rows: [
      ['Esc', '1', '2', '3', '4', '5'],
      ['`', 'Q', 'W', 'E', 'R', 'T'],
      ['Caps Word', 'A', 'S', 'D', 'F', 'G'],
      ['=', 'Z', 'X', 'C', 'V', 'B'],
    ],
    thumbs: ['Space', 'Tab'],
  },
  {
    side: 'right',
    rows: [
      ['6', '7', '8', '9', '0', '-'],
      ['Y', 'U', 'I', 'O', 'P', '\\'],
      ['H', 'J', 'K', 'L', ';', "'"],
      ['N', 'M', ',', '.', '/', 'F12'],
    ],
    thumbs: ['Enter', 'Backspace'],
  },
];
const labels = hands.flatMap(hand => [...hand.rows.flat(), ...hand.thumbs]);

const legends: Record<string, string> = {
  Space: '␣',
  Enter: '↵',
  Backspace: '⌫',
  ';': '; :',
};

const holds: Record<string, string> = {
  S: '⌥',
  D: '⇧',
  F: 'L Ctrl',
  G: '⌘',
  H: '⌘',
  J: 'R Ctrl',
  K: '⇧',
  L: '⌥',
  B: 'L3',
  Space: 'L1',
  Tab: 'L4',
  Enter: 'Hyper',
  Backspace: 'L2',
};

const modifiers: Record<string, string> = {
  AltLeft: 'S',
  ShiftLeft: 'D',
  ControlLeft: 'F',
  MetaLeft: 'G',
  MetaRight: 'H',
  ControlRight: 'J',
  ShiftRight: 'K',
  AltRight: 'L',
};

const HYPER_LABEL = 'Enter';

function useRovingTabStop(
  board: RefObject<HTMLElement | null>,
  order: ReadonlyArray<string>,
  initial: string
) {
  const [tabStop, setTabStop] = useState(initial);
  return {
    keyProps: (label: string) => ({
      tabIndex: tabStop === label ? 0 : -1,
      onFocus: () => setTabStop(label),
    }),
    moveWithArrows(event: KeyboardEvent<HTMLElement>) {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return false;
      if (!board.current?.contains(event.target as Node)) return false;
      event.preventDefault();
      const step = event.key === 'ArrowRight' ? 1 : -1;
      const index =
        (order.indexOf(tabStop) + step + order.length) % order.length;
      board.current.querySelectorAll('button')[index]?.focus();
      return true;
    },
  };
}

function modifierLabel(event: KeyboardEvent<HTMLElement>) {
  const hyper =
    event.ctrlKey && event.altKey && event.metaKey && event.shiftKey;
  return hyper ? HYPER_LABEL : modifiers[event.code];
}

function staysNative(event: KeyboardEvent<HTMLElement>) {
  const isShortcut = event.metaKey || event.ctrlKey || event.altKey;
  const movesFocusOrCloses = event.key === 'Tab' || event.key === 'Escape';
  const activatesFocusedControl =
    (event.key === ' ' || event.key === 'Enter') &&
    event.target !== event.currentTarget;
  return isShortcut || movesFocusOrCloses || activatesFocusedControl;
}

function typedLabel(event: KeyboardEvent<HTMLElement>) {
  let label = event.key.length === 1 ? event.key.toUpperCase() : event.key;
  if (label === ' ') label = 'Space';
  if (label === ':') label = ';';
  return labels.includes(label) ? label : undefined;
}

function keyName(label: string) {
  if (label === 'Esc') return 'Escape';
  if (!holds[label]) return label;
  return `${label} · Hold: ${holds[label]}`;
}

function MiniKeyboard() {
  return (
    <svg className="mini" viewBox="0 0 64 30" aria-hidden="true">
      <defs>
        <g id="column" stroke="var(--osaka-ink)" strokeWidth=".7">
          <rect width="4" height="4" rx=".8" />
          <rect y="4" width="4" height="4" rx=".8" />
          <rect y="8" width="4" height="4" rx=".8" />
          <rect y="12" width="4" height="4" rx=".8" />
        </g>
        <g id="half">
          <g fill="var(--osaka-cream)">
            <use href="#column" y="1.2" />
            <use href="#column" x="4" y="1.2" />
            <use href="#column" x="8" y=".6" />
            <use href="#column" x="12" />
            <use href="#column" x="16" y=".8" />
            <use href="#column" x="20" y="1.2" />
          </g>
          <g
            transform="translate(22 18) rotate(30)"
            fill="var(--osaka-blue)"
            stroke="var(--osaka-ink)"
            strokeWidth=".7"
          >
            <rect width="4" height="4" rx=".8" />
            <rect x="4" width="4" height="6" rx=".8" />
          </g>
        </g>
      </defs>
      <g className="left-half">
        <use href="#half" x="2" y="2" />
      </g>
      <g className="right-half">
        <use href="#half" transform="translate(62 2) scale(-1 1)" />
      </g>
    </svg>
  );
}

export function Voyager() {
  const dialog = useRef<HTMLDialogElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('');
  const roving = useRovingTabStop(board, labels, 'Q');

  function play(label: string) {
    setActive(label);
    clickKey();
  }

  function onKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (roving.moveWithArrows(event)) return;
    if (event.repeat) return;
    const label =
      modifierLabel(event) ??
      (staysNative(event) ? undefined : typedLabel(event));
    if (!label) return;
    if (label === 'Space' || label === 'Backspace') event.preventDefault();
    play(label);
  }

  function renderKey(label: string) {
    return (
      <button
        key={label}
        type="button"
        {...roving.keyProps(label)}
        aria-label={keyName(label)}
        data-key={label}
        data-active={active === label}
        onClick={() => play(label)}
      >
        {legends[label] ?? label}
        {holds[label] && <small>{holds[label]}</small>}
      </button>
    );
  }

  return (
    <>
      <button
        type="button"
        className="keyboard-trigger text-link"
        aria-haspopup="dialog"
        onClick={() => {
          clickKey();
          dialog.current?.showModal();
          dialog.current?.focus();
        }}
      >
        <MiniKeyboard />
        split keyboards
      </button>
      <dialog
        className="voyager"
        ref={dialog}
        aria-labelledby="keyboard-title"
        closedby="any"
        onKeyDown={onKeyDown}
        onClose={() => setActive('')}
      >
        <div className="flex items-center gap-1">
          <h2 className="me-auto text-xl font-semibold" id="keyboard-title">
            ZSA Voyager
          </h2>
          <SoundButton />
          <Button
            variant="ghost"
            size="icon-touch"
            className="text-muted-foreground"
            aria-label="Close keyboard"
            onClick={() => dialog.current?.close()}
          >
            <XIcon />
          </Button>
        </div>
        <p>
          It took me a month to get back to 40 words a minute on this thing.
        </p>
        <div
          ref={board}
          className="board"
          role="group"
          aria-label="Keyboard. Use left and right arrows to move between keys."
        >
          {hands.map(hand => (
            <div className="board-half" key={hand.side}>
              {hand.rows.map(row => (
                <div key={row[0]} className="key-row">
                  {row.map(renderKey)}
                </div>
              ))}
              <div className="key-row thumb-cluster">
                {hand.thumbs.map(renderKey)}
              </div>
            </div>
          ))}
        </div>
        <div className="keyboard-caption">
          <span aria-live="polite">
            {active ? `Key: ${keyName(active)}` : 'Type a letter or tap a key.'}
          </span>
          <Link
            className="text-link"
            to="/posts/$slug"
            params={{ slug: 'my-setup' }}
          >
            My setup →
          </Link>
        </div>
      </dialog>
    </>
  );
}
