"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { SITE } from "@/lib/config/site";
import { ALBUMS, tracksOf } from "@/lib/state/car-kids";
import { type IphoneAppId, QUICK_ACTIONS } from "@/lib/state/iphone-copy";
import { mediumDateText } from "@/lib/state/now-format";
import { FEATURED_PHOTO, PHOTO_LIBRARY } from "@/lib/state/photos";
import { PROJECTS } from "@/lib/state/projects";
import { cn } from "@/lib/utils";
import { AppIcon, type CalendarFace } from "./app-icons";
import { APPS, type AppLaunch } from "./apps";
import { useIphoneData } from "./data";
import {
  CalendarGlyph,
  Compose,
  Envelope,
  Globe,
  LibraryGlyph,
  NoteGlyph,
  PlayGlyph,
} from "./glyphs";
import styles from "./iphone.module.css";
import { clamp, type Rect } from "./motion";
import { useMusicControls } from "./music/player";

/** An icon's open menu: which app's, and where its icon and the home
 * screen are, in the screen's own pixels. */
export interface QuickMenu {
  id: IphoneAppId;
  icon: Rect;
  w: number;
  h: number;
  /** Fading out: drawn, no longer taking input. */
  leaving: boolean;
  /** An action is opening its app: the icon's own zoom takes over from the
   * lifted copy at once. */
  launching: boolean;
  /** Each opening is a new menu, even over one still fading out. */
  key: number;
}

interface Action {
  label: string;
  detail?: string;
  glyph: ReactNode;
  /** Leaves the phone for a page of its own. */
  href?: string;
  /** Opens an app, deeper than its icon would. */
  open?: { id: IphoneAppId; launch?: AppLaunch };
  /** Runs inside the tap, before the app opens. */
  before?: () => void;
}

/** What each app offers. Only things that are really there: no "Remove App"
 * that doesn't. */
function useActions(id: IphoneAppId): Action[] {
  const { notes } = useIphoneData();
  const music = useMusicControls();
  switch (id) {
    case "notes":
      return notes.slice(0, 3).map((note) => ({
        label: note.title,
        detail: mediumDateText(note.date),
        glyph: <NoteGlyph />,
        open: { id, launch: { note: note.slug } },
      }));
    case "photos":
      return [
        {
          label: QUICK_ACTIONS.featuredPhoto,
          glyph: <LibraryGlyph />,
          open: {
            id,
            launch: {
              photo: Math.max(
                0,
                PHOTO_LIBRARY.findIndex((p) => p.image === FEATURED_PHOTO),
              ),
            },
          },
        },
      ];
    case "safari":
      return PROJECTS.slice(0, 3).map((project) => ({
        label: project.title,
        detail: new URL(project.link).hostname.replace("www.", ""),
        glyph: <Globe />,
        open: { id, launch: { project: project.id } },
      }));
    case "mail":
      return [
        { label: QUICK_ACTIONS.newMessage, glyph: <Compose />, open: { id } },
      ];
    case "calendar":
      return [
        {
          label: QUICK_ACTIONS.bookCall,
          detail: QUICK_ACTIONS.bookCallDetail,
          glyph: <CalendarGlyph />,
          href: SITE.contact.booking,
        },
      ];
    case "contacts":
      return [
        {
          label: QUICK_ACTIONS.writeToMe,
          glyph: <Envelope />,
          open: { id: "mail" },
        },
        {
          label: QUICK_ACTIONS.bookCall,
          detail: QUICK_ACTIONS.bookCallDetail,
          glyph: <CalendarGlyph />,
          href: SITE.contact.booking,
        },
        {
          label: "LinkedIn",
          glyph: <Globe />,
          href: SITE.social.linkedin,
        },
      ];
    case "settings":
      return [
        {
          label: QUICK_ACTIONS.wallpaper,
          glyph: <LibraryGlyph />,
          open: { id, launch: { settings: "wallpaper" } },
        },
      ];
    case "music": {
      const latest = ALBUMS[0];
      return latest
        ? [
            {
              label: QUICK_ACTIONS.playLatest,
              detail: latest.title,
              glyph: <PlayGlyph />,
              open: { id, launch: { nowPlaying: true } },
              // Browsers only start audio inside the tap itself.
              before: () => music.play(tracksOf(latest), 0),
            },
          ]
        : [];
    }
    default:
      return [];
  }
}

/** The menu's width, and how close it may come to the screen's edge. */
const WIDTH = 272;
const EDGE = 14;
/** Between the icon and its menu. */
const GAP = 14;

/**
 * An app's quick actions, as iOS shows them when its icon is held down: the
 * home screen blurs away behind the icon, and a glass menu grows out of it.
 * A held finger can slide straight onto an action and let go (home-screen
 * does the hit-testing); a right click or the keyboard's menu key opens the
 * same menu.
 */
export function QuickActions({
  menu,
  calendar,
  onOpen,
  onClose,
  onLeft,
}: {
  menu: QuickMenu;
  calendar: CalendarFace | null;
  onOpen: (id: IphoneAppId, launch?: AppLaunch) => void;
  /** Put it away. `refocus` when nothing else is about to take focus. */
  onClose: (refocus: boolean) => void;
  /** The fade-out finished. */
  onLeft: () => void;
}) {
  const { id, icon, w, h, leaving, launching } = menu;
  const actions = useActions(id);
  const menuRef = useRef<HTMLDivElement>(null);

  // A frame later, as for Spotlight: focusing in the commit forces the
  // menu's first layout before its animation can start.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      menuRef.current
        ?.querySelector<HTMLElement>("[role=menuitem]")
        ?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    const items = [
      ...(menuRef.current?.querySelectorAll<HTMLElement>("[role=menuitem]") ??
        []),
    ];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const to = {
      ArrowDown: (at + 1) % items.length,
      ArrowUp: at > 0 ? at - 1 : items.length - 1,
      Home: 0,
      End: items.length - 1,
    }[event.key];
    if (to !== undefined) {
      event.preventDefault();
      items[to]?.focus({ preventScroll: true });
    } else if (event.key === "Escape" || event.key === "Tab") {
      event.preventDefault();
      // Not on to the window, where Escape closes apps.
      event.stopPropagation();
      onClose(true);
    }
  };

  const left = clamp(icon.x, EDGE, Math.max(EDGE, w - WIDTH - EDGE));
  const above = icon.y + icon.size / 2 > h / 2;
  const originX = icon.x + icon.size / 2 - left;

  return (
    <div
      className={cn(styles.quickMenuHost, leaving && styles.quickMenuLeaving)}
      inert={leaving}
      // Each layer fades by itself, and they finish together.
      onAnimationEnd={leaving ? onLeft : undefined}
    >
      <button
        type="button"
        className={styles.quickMenuDismiss}
        onClick={() => onClose(true)}
        // The click after a long press can leave focus here: Escape has to
        // work from it too.
        onKeyDown={onKeyDown}
        aria-label="Close menu"
        tabIndex={-1}
      />
      {launching ? null : (
        <span
          className={styles.quickMenuIcon}
          style={{ left: icon.x, top: icon.y }}
          aria-hidden
        >
          <AppIcon
            art={APPS[id].art}
            calendar={id === "calendar" ? calendar : undefined}
          />
        </span>
      )}
      <div
        ref={menuRef}
        role="menu"
        tabIndex={-1}
        aria-label={`${APPS[id].name} quick actions`}
        className={styles.quickMenu}
        style={{
          left,
          width: WIDTH,
          ...(above
            ? { bottom: h - icon.y + GAP }
            : { top: icon.y + icon.size + GAP }),
          transformOrigin: `${originX}px ${above ? "100%" : "0"}`,
        }}
        onKeyDown={onKeyDown}
      >
        {actions.map((action) => {
          const face = (
            <>
              {action.glyph}
              <span className={styles.quickMenuText}>
                <span className={styles.quickMenuLabel}>{action.label}</span>
                {action.detail ? (
                  <span className={styles.quickMenuDetail}>
                    {action.detail}
                  </span>
                ) : null}
              </span>
            </>
          );
          return action.href ? (
            <a
              key={action.label}
              role="menuitem"
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.quickMenuItem}
              // The menu can open under a finger still down: the browser
              // would pick the link up.
              draggable={false}
              onClick={() => onClose(true)}
            >
              {face}
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ) : (
            <button
              key={action.label}
              type="button"
              role="menuitem"
              className={styles.quickMenuItem}
              onClick={() => {
                action.before?.();
                if (action.open) {
                  onOpen(action.open.id, action.open.launch);
                }
              }}
            >
              {face}
            </button>
          );
        })}
      </div>
    </div>
  );
}
