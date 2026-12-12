import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  GithubLogoIcon,
  TerminalIcon,
} from "@phosphor-icons/react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LazyMotion, m, useReducedMotion } from "motion/react";
import { useAnimate } from "motion/react-mini";
import { useContext, useLayoutEffect, useRef } from "react";
import { PostListItem } from "@/components/post-list-item";
import { ShellMode } from "@/components/site-header";
import { Voyager } from "@/components/voyager";
import { loadMotionFeatures } from "@/lib/motion";
import { getPost } from "@/lib/posts";

export const Route = createFileRoute("/")({
  component: Home,
});

const selected = [
  "use-sync-external-store",
  "view-transitions",
  "something-heavy",
  "how-to-do-great-work",
];

const projects = [
  {
    name: "Dotfiles",
    href: "https://github.com/shaked-frame/dotfiles",
    description: "How I set up my terminal, Neovim, and Zed.",
    Icon: TerminalIcon,
    color: "ink",
    preview: (
      <span className="terminal-preview">
        <b>~/.config</b> $ ls{"\n"}
        {"nvim   ghostty   lazygit\nrex    zed       atuin\n"}
        <b>~/dotfiles</b> $ ▌
      </span>
    ),
  },
];

const SLIDE_SECONDS = 0.3;
const WORDS_CLEAR_AFTER = 0.3 * SLIDE_SECONDS;
const MODE_LABELS = ".command, .field";

function useFadeInLabelsAfterSlide(shell: boolean, wordsSlide: boolean) {
  const [scope, animate] = useAnimate();
  const lastMode = useRef(shell);
  useLayoutEffect(() => {
    if (lastMode.current === shell) return;
    lastMode.current = shell;
    animate(
      MODE_LABELS,
      { opacity: [0, 1] },
      { delay: wordsSlide ? WORDS_CLEAR_AFTER : 0, duration: 0.14 },
    );
  }, [animate, shell, wordsSlide]);
  return scope;
}

function Home() {
  const shell = useContext(ShellMode);
  const wordsSlide = !useReducedMotion();
  const bio = useFadeInLabelsAfterSlide(shell, wordsSlide);

  const slideIntoColumn = {
    layout: wordsSlide ? "position" : false,
    layoutDependency: shell,
    transition: { type: "spring", duration: SLIDE_SECONDS, bounce: 0 },
  } as const;

  return (
    <LazyMotion strict features={loadMotionFeatures}>
      <main className="notebook content-grid">
        <section className="intro">
          <figure className="opening-quote">
            <blockquote cite="https://paulgraham.com/greatwork.html">
              “At each stage do whatever seems most interesting and gives you the best options for
              the future. I call this approach ‘
              <em>
                staying upwind.
                <svg viewBox="0 0 220 15" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M2 11Q78 -3 211 6Q226 8 216 10C122 6 68 7 6 15Q-1 15 2 11Z" />
                </svg>
              </em>
              ’ This is how most people who’ve done great work seem to have done it.”
            </blockquote>
            <figcaption>
              Paul Graham,{" "}
              <cite>
                <a className="text-link" href="https://paulgraham.com/greatwork.html">
                  How to Do Great Work
                </a>
              </cite>
            </figcaption>
          </figure>
          <h1
            ref={bio}
            id="bio"
            className={shell ? "shell-profile" : undefined}
            aria-live="polite"
            aria-atomic="true"
          >
            <span className="command">{shell ? "$ whoami" : "I’m "}</span>
            <m.span className="bio-value bio-name" {...slideIntoColumn}>
              <strong>Shaked Hagag</strong>
              {!shell && ","}
            </m.span>
            <span className="command">{shell ? "$ cat ~/.profile" : " a "}</span>
            {shell && <span className="field">role</span>}
            <m.span className="bio-value" {...slideIntoColumn}>
              founding engineer
            </m.span>
            <span className="field">{shell ? "company" : " at "}</span>
            <m.span className="bio-value" {...slideIntoColumn}>
              <a className="company" href="https://www.framesecurity.com/">
                <img src="/frame.png" alt="" width="18" height="18" />
                Frame Security
              </a>
              {!shell && "."}
            </m.span>
            {!shell && (
              <span className="field">
                {" Before that, I spent nearly three years at "}
                <span className="bio-value">
                  <a className="company" href="https://www.openweb.com/">
                    <img src="/openweb.png" alt="" width="18" height="18" />
                    OpenWeb
                  </a>
                  , as a Frontend Engineer.
                </span>
              </span>
            )}
          </h1>
          <m.div {...slideIntoColumn}>
            My friends at the office call me{" "}
            <span className="whitespace-nowrap">
              <button type="button" className="text-link" popoverTarget="ricer-definition">
                ricer
              </button>
            </span>
            <span id="ricer-definition" className="definition" popover="auto" role="definition">
              In computing, "rice" (or "ricing") means deeply customizing a computer's look and
              feel—most famously a Linux or Unix desktop—for aesthetics and personal style.
            </span>{" "}
            because: I'm constantly tweaking my setup, I'm using <Voyager />, I appreciate good
            developer tools, and like making{" "}
            <Link className="text-link" to="/posts/$slug" params={{ slug: "zed" }}>
              every editor feel like Neovim
            </Link>
            . (altough I keep getting back to nvim)
          </m.div>
        </section>
        <m.section {...slideIntoColumn}>
          <h2 className="section-label">Selected notes</h2>
          {selected.map((slug) => {
            const post = getPost(slug);
            return post && <PostListItem key={slug} post={post} />;
          })}
          <Link to="/posts" className="more-link" viewTransition>
            All notes <ArrowRightIcon aria-hidden />
          </Link>
        </m.section>
        <m.section {...slideIntoColumn}>
          <h2 className="section-label">Dotfiles for the nerds</h2>
          {projects.map(({ name, description, href, Icon, color, preview }) => (
            <a key={name} href={href} className="project row">
              <span className={`app-icon ${color}`}>
                <Icon weight="bold" />
              </span>
              <span>
                <span className="row-title">{name}</span>
                <span className="block text-muted-foreground">{description}</span>
              </span>
              <ArrowUpRightIcon className="external" aria-hidden />
              <span className="project-preview" aria-hidden="true">
                {preview}
              </span>
            </a>
          ))}
        </m.section>
        <m.footer {...slideIntoColumn} className="endnote">
          <a href="https://github.com/shaked-frame">
            <GithubLogoIcon weight="fill" /> GitHub <ArrowUpRightIcon />
          </a>
        </m.footer>
      </main>
    </LazyMotion>
  );
}
