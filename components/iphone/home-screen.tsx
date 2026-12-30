"use client";

import { type MotionValue, m } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { IPHONE_COPY, type IphoneAppId } from "@/lib/state/iphone-copy";
import { mediumDateText } from "@/lib/state/now-format";
import { FEATURED_PHOTO } from "@/lib/state/photos";
import { cn } from "@/lib/utils";
import { AppIcon, type CalendarFace } from "./app-icons";
import { APPS, type AppLaunch, WEB_CLIPS } from "./apps";
import { Magnifier } from "./glyphs";
import styles from "./iphone.module.css";
import { clamp, rectWithin, useVelocityTracker } from "./motion";
import { QuickActions, type QuickMenu } from "./quick-actions";
import { useMinute } from "./use-clock";

const GRID_APPS: IphoneAppId[] = ["calendar", "contacts", "settings", "music"];
const DOCK_APPS: IphoneAppId[] = ["notes", "safari", "photos", "mail"];

/** A swipe down from this close to the top edge (in the screen's pixels) is
 * for Notification Center; from anywhere else it's for Spotlight. */
const TOP_EDGE = 44;

interface HomeScreenProps {
  inert: boolean;
  calendar: CalendarFace | null;
  notes: { title: string; date: string; slug: string }[];
  homeRef: React.RefObject<HTMLDivElement | null>;
  registerIcon: (id: IphoneAppId, el: HTMLElement | null) => void;
  onOpen: (
    id: IphoneAppId,
    options?: { from?: HTMLElement; launch?: AppLaunch; opener?: HTMLElement },
  ) => void;
  /** The grid's wrapper, which leans in as an app opens over it (moved by
   * the launch scene, apart from the unlock's zoom on the grid itself). */
  zoomRef: (el: HTMLDivElement | null) => void;
  /** The grid and the dock, which the unlock's spring moves on the
   * compositor (compositor-spring). */
  gridRef: React.RefObject<HTMLElement | null>;
  bottomRef: React.RefObject<HTMLDivElement | null>;
  /** The unlock's styles for the grid and for the dock and Search pill
   * (useDrive): their first, after which the unlock writes them itself. */
  gridStyle?: React.CSSProperties;
  bottomStyle?: React.CSSProperties;
  searchRef: React.RefObject<HTMLButtonElement | null>;
  /** Open Spotlight; `focus` raises the keyboard (a tap can, a swipe can't). */
  onSearch: (focus: boolean) => void;
  /** The swipe down into Spotlight, which follows the finger: how far, 0 to
   * 1, is written here while it's dragged. */
  searchPull: MotionValue<number>;
  /** The swipe took hold, or let go (with its downward speed, px/ms). */
  onSearchPull: (phase: "start" | "end", velocity?: number) => void;
  /** The lock screen's place: 0 down over the home screen, 1 away. A swipe
   * down from the top edge pulls it back down, as Notification Center. */
  unlock: MotionValue<number>;
  /** That swipe took hold, or let go (with its downward speed, in screen
   * heights per second). */
  onCoverPull: (phase: "start" | "end", velocity?: number) => void;
}

export function HomeScreen({
  inert,
  calendar,
  notes,
  homeRef,
  registerIcon,
  onOpen,
  zoomRef,
  gridRef,
  bottomRef,
  gridStyle,
  bottomStyle,
  searchRef,
  onSearch,
  searchPull,
  onSearchPull,
  unlock,
  onCoverPull,
}: HomeScreenProps) {
  const now = useMinute();
  // A swipe down anywhere on the home screen opens Spotlight, as on iOS,
  // even when it starts on an icon: that icon's tap is then swallowed. From
  // the top edge it brings Notification Center down instead.
  const pull = useRef<{
    id: number;
    x: number;
    y: number;
    /** Past the slop and following the finger. */
    active: boolean;
    /** From the top edge: pulls Notification Center, not Spotlight. */
    cover: boolean;
    /** The screen's height as drawn, for how far a pull has come. */
    height: number;
  } | null>(null);
  const swallowClick = useRef(false);
  const tracker = useVelocityTracker();
  // A long press on an icon lifts it into its quick actions and, as on iOS,
  // doesn't open the app when the finger comes up.
  const press = useRef<{ timer: number; cell: HTMLElement | null } | null>(
    null,
  );
  const endPress = () => {
    if (press.current) {
      clearTimeout(press.current.timer);
      press.current.cell?.removeAttribute("data-held");
      press.current = null;
    }
  };
  const [menu, setMenu] = useState<QuickMenu | null>(null);
  /** The finger that opened the menu, still down: it can slide onto an
   * action and let go there. */
  const menuFinger = useRef<number | null>(null);
  /** When that finger came up. A browser may still send its click a moment
   * later, onto the menu's dismiss layer, which by then covers the icon. */
  const menuReleased = useRef(0);
  // Locked from under it, or an app opened over it (a banner's): it goes.
  // Its own action opening an app leaves it to fade out.
  if (inert && menu && !menu.leaving) {
    setMenu(null);
  }
  const openMenu = (cell: HTMLElement) => {
    const id = cell.dataset.app as IphoneAppId | undefined;
    const home = homeRef.current;
    const icon = cell.firstElementChild as HTMLElement | null;
    if (!(id && home && icon) || (menu && !menu.leaving)) {
      return;
    }
    pull.current = null;
    // A tick under the finger, where the browser has one to give.
    navigator.vibrate?.(10);
    setMenu({
      id,
      icon: rectWithin(icon, home),
      w: home.clientWidth,
      h: home.clientHeight,
      leaving: false,
      launching: false,
      key: performance.now(),
    });
  };
  const cellOf = (id: IphoneAppId) =>
    homeRef.current?.querySelector<HTMLElement>(`[data-app="${id}"]`);
  const closeMenu = (refocus: boolean) => {
    menuFinger.current = null;
    // Flushed, so the icon is out of its inert layer before it takes focus.
    flushSync(() => setMenu((m) => m && { ...m, leaving: true }));
    if (refocus && menu) {
      cellOf(menu.id)?.focus({ preventScroll: true });
    }
  };
  const openFromMenu = (id: IphoneAppId, launch?: AppLaunch) => {
    menuFinger.current = null;
    setMenu((m) => m && { ...m, leaving: true, launching: true });
    onOpen(id, { launch });
  };
  /** Light the action under the finger that opened the menu. */
  const trackMenu = (x: number, y: number) => {
    const over = document
      .elementFromPoint(x, y)
      ?.closest<HTMLElement>("[role=menuitem]");
    for (const item of homeRef.current?.querySelectorAll("[role=menuitem]") ??
      []) {
      item.toggleAttribute("data-active", item === over);
    }
    return over;
  };

  const onPointerDown = (event: React.PointerEvent) => {
    swallowClick.current = false;
    // The menu takes its own taps.
    if (menu && !menu.leaving) {
      return;
    }
    endPress();
    const cell = (event.target as HTMLElement).closest<HTMLElement>(
      `.${styles.cell}`,
    );
    const { pointerId } = event;
    if (cell && event.button === 0) {
      press.current = {
        cell,
        timer: window.setTimeout(() => {
          swallowClick.current = true;
          cell.setAttribute("data-held", "");
          if (cell.dataset.app) {
            menuFinger.current = pointerId;
            openMenu(cell);
          }
        }, 500),
      };
      // Let go anywhere, even off the phone: the icon settles, and a click
      // that never comes (released elsewhere) isn't left to be swallowed.
      const letGo = () => {
        endPress();
        setTimeout(() => {
          swallowClick.current = false;
        }, 0);
      };
      window.addEventListener("pointerup", letGo, { once: true });
      window.addEventListener("pointercancel", letGo, { once: true });
    }
    if (event.button === 0) {
      const box = event.currentTarget.getBoundingClientRect();
      const scale = box.height / event.currentTarget.clientHeight || 1;
      pull.current = {
        id: event.pointerId,
        x: event.clientX,
        y: event.clientY,
        active: false,
        cover: event.clientY - box.top < TOP_EDGE * scale,
        height: box.height || 1,
      };
      tracker.reset();
      tracker.add(event.clientY, event.timeStamp);
    }
  };
  const onPointerMove = (event: React.PointerEvent) => {
    if (menuFinger.current === event.pointerId) {
      trackMenu(event.clientX, event.clientY);
      return;
    }
    const start = pull.current;
    if (!start || start.id !== event.pointerId) {
      return;
    }
    const dy = event.clientY - start.y;
    if (Math.hypot(event.clientX - start.x, dy) > 10) {
      endPress();
    }
    if (!start.active) {
      if (Math.abs(dy) < 10 || dy < Math.abs(event.clientX - start.x) * 1.5) {
        if (Math.abs(event.clientX - start.x) > 10) {
          pull.current = null;
        }
        return;
      }
      // From here it follows the finger, without jumping by the slop.
      start.active = true;
      start.y = event.clientY;
      swallowClick.current = true;
      event.currentTarget.setPointerCapture(event.pointerId);
      (start.cover ? onCoverPull : onSearchPull)("start");
      return;
    }
    tracker.add(event.clientY, event.timeStamp);
    if (start.cover) {
      unlock.set(clamp(1 - dy / start.height, 0, 1));
    } else {
      searchPull.set(clamp(dy / 140, 0, 1));
    }
  };
  const endPull = (event: React.PointerEvent) => {
    endPress();
    if (menuFinger.current === event.pointerId) {
      menuFinger.current = null;
      menuReleased.current = performance.now();
      const item = trackMenu(event.clientX, event.clientY);
      if (item && event.type === "pointerup") {
        // Its click is wanted; only the held icon's isn't.
        swallowClick.current = false;
        item.click();
      }
      return;
    }
    const start = pull.current;
    pull.current = null;
    if (start?.active) {
      // The tracker reports upward as positive.
      const down = -tracker.velocity();
      if (start.cover) {
        onCoverPull("end", (down * 1000) / start.height);
      } else {
        onSearchPull("end", down);
      }
    }
  };
  const notesWidget = useRef<HTMLDivElement>(null);
  // Out of the whole widget, and back to the row or header that was used.
  const openNotes = (opener: HTMLElement, note?: string) =>
    onOpen("notes", {
      from: notesWidget.current ?? undefined,
      launch: note ? { note } : undefined,
      opener,
    });

  const appButton = (id: IphoneAppId, labelled: boolean) => (
    <button
      key={id}
      type="button"
      className={styles.cell}
      data-app={id}
      data-menu={(menu?.id === id && !menu.leaving) || undefined}
      onClick={(event) =>
        onOpen(id, {
          from: event.currentTarget.firstElementChild as HTMLElement,
        })
      }
      onPointerDown={() => APPS[id].load()}
      aria-label={labelled ? undefined : APPS[id].name}
    >
      <AppIcon
        art={APPS[id].art}
        calendar={id === "calendar" ? calendar : undefined}
        ref={(el) => registerIcon(id, el)}
      />
      {labelled ? (
        <span className={styles.cellLabel}>{APPS[id].name}</span>
      ) : null}
    </button>
  );

  return (
    // The zoom is on the grid, not here: scaling the dock would make it
    // re-blur its backdrop on every frame of every unlock and app launch.
    // Nor any opacity here, which would cut the dock's blur off from the
    // wallpaper behind it.
    <m.div
      ref={homeRef}
      className={styles.home}
      inert={inert}
      tabIndex={-1}
      aria-label="Home Screen"
      role="region"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endPull}
      onPointerCancel={endPull}
      // A long press is ours, not the browser's callout. A right click, or
      // the keyboard's menu key, opens an app's quick actions too; on a
      // bookmark it's a link like any other, with the browser's own menu.
      onContextMenu={(event) => {
        const cell = (event.target as HTMLElement).closest<HTMLElement>(
          `.${styles.cell}`,
        );
        if (cell?.dataset.app || press.current) {
          event.preventDefault();
        }
        if (cell?.dataset.app && !press.current) {
          openMenu(cell);
        }
      }}
      onClickCapture={(event) => {
        if (swallowClick.current) {
          swallowClick.current = false;
          event.preventDefault();
          event.stopPropagation();
        }
      }}
    >
      <div
        ref={zoomRef}
        className={styles.homeZoom}
        inert={menu !== null && !menu.leaving}
      >
        <m.nav
          ref={gridRef}
          className={styles.homeGrid}
          style={gridStyle}
          aria-label="Apps"
        >
          <button
            type="button"
            className={cn(styles.cell, styles.widgetCell)}
            onClick={(event) =>
              onOpen("photos", {
                from: event.currentTarget.firstElementChild as HTMLElement,
              })
            }
            onPointerDown={() => APPS.photos.load()}
          >
            <span className={styles.widget}>
              <Image
                src={FEATURED_PHOTO}
                alt=""
                fill
                sizes="180px"
                placeholder="blur"
                className={styles.widgetPhoto}
              />
              <span className={styles.widgetCaption}>Featured</span>
            </span>
            <span className={styles.cellLabel}>Photos</span>
          </button>

          {/* Like the real Notes widget, each note is its own tap target and
            opens straight into that note; the header opens the list. All of
            them zoom the app out of the widget. */}
          <div
            className={cn(styles.cell, styles.widgetCell)}
            onPointerDown={() => APPS.notes.load()}
          >
            <div
              ref={notesWidget}
              className={cn(styles.widget, styles.widgetNotes)}
            >
              <button
                type="button"
                className={styles.widgetNotesHead}
                onClick={(event) => openNotes(event.currentTarget)}
              >
                Writing
                <span aria-hidden>›</span>
              </button>
              {notes.map((note) => (
                <button
                  key={note.slug}
                  type="button"
                  className={styles.widgetNote}
                  onClick={(event) => openNotes(event.currentTarget, note.slug)}
                >
                  <span className={styles.widgetNoteTitle}>{note.title}</span>
                  {/* In the reader's locale, written before first paint by
                      NOW_SCRIPT; the server's is the blog's own. */}
                  <span
                    className={styles.widgetNoteDate}
                    data-now="medium"
                    data-since={note.date}
                    suppressHydrationWarning
                  >
                    {now ? mediumDateText(note.date) : note.date}
                  </span>
                </button>
              ))}
            </div>
            {/* The label opens Notes too, as the Photos widget's does. The
              header is the keyboard's and screen reader's way in, so this
              stays out of both. */}
            <button
              type="button"
              className={cn(styles.cellLabel, styles.cellLabelButton)}
              onClick={(event) => openNotes(event.currentTarget)}
              tabIndex={-1}
              aria-hidden
            >
              Notes
            </button>
          </div>

          {GRID_APPS.map((id) => appButton(id, true))}

          {WEB_CLIPS.map((clip) => (
            <a
              key={clip.name}
              href={clip.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.cell}
            >
              <AppIcon art={clip.art} />
              <span className={styles.cellLabel}>{clip.name}</span>
              <span className="sr-only"> (opens in new tab)</span>
            </a>
          ))}
        </m.nav>
      </div>

      <m.div
        ref={bottomRef}
        className={styles.homeBottom}
        style={bottomStyle}
        inert={menu !== null && !menu.leaving}
      >
        <button
          ref={searchRef}
          type="button"
          className={styles.search}
          onClick={() => onSearch(true)}
        >
          <Magnifier width={12} height={12} />
          {IPHONE_COPY.searchLabel}
        </button>
        <nav className={styles.dock} aria-label="Dock">
          {DOCK_APPS.map((id) => appButton(id, false))}
        </nav>
      </m.div>

      {menu ? (
        <QuickActions
          key={menu.key}
          menu={menu}
          calendar={calendar}
          onOpen={openFromMenu}
          onClose={closeMenu}
          onDismiss={() => {
            if (performance.now() - menuReleased.current > 350) {
              closeMenu(true);
            }
          }}
          onLeft={() => setMenu(null)}
        />
      ) : null}
    </m.div>
  );
}
