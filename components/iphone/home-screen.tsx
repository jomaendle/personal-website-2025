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

/** How long after a finger lifts its click can still come, in ms. */
const CLICK_LAG = 350;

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
    /** Where the lock screen was as the finger caught it: 1, or less while
     * it was still on its way up. */
    base: number;
    /** The screen's height as drawn, for how far a pull has come. */
    height: number;
  } | null>(null);
  /** The click that ends a drag or a long press isn't a tap. It comes within
   * CLICK_LAG of the finger lifting, or never. */
  const swallowClick = useRef(false);
  const swallowTimer = useRef(0);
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
  /** The finger that opened the menu, still down, and where it went down. It
   * can slide onto an action and let go there; one that stays put chooses
   * nothing, though the menu may have opened right under it. */
  const menuFinger = useRef<{
    id: number;
    x: number;
    y: number;
    slid: boolean;
  } | null>(null);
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

  /** The finger is gone, however that came about. It chose an action only if
   * it slid onto one and let go there. */
  const endPull = (
    event: Pick<PointerEvent, "type" | "pointerId" | "clientX" | "clientY">,
  ) => {
    endPress();
    const finger = menuFinger.current;
    if (finger?.id === event.pointerId) {
      menuFinger.current = null;
      const item =
        finger.slid && event.type === "pointerup"
          ? trackMenu(event.clientX, event.clientY)
          : trackMenu(-1, -1); // Over nothing, so nothing stays lit.
      if (item) {
        // This click is wanted; the finger's own, if one comes, isn't.
        swallowClick.current = false;
        item.click();
        swallowClick.current = true;
      }
      return;
    }
    const start = pull.current;
    if (start?.id !== event.pointerId) {
      return;
    }
    pull.current = null;
    if (start.active) {
      // The tracker reports upward as positive.
      const down = -tracker.velocity();
      if (start.cover) {
        onCoverPull("end", (down * 1000) / start.height);
      } else {
        onSearchPull("end", down);
      }
    }
  };
  const onPointerDown = (event: React.PointerEvent) => {
    // One finger at a time: a second can't take a pull over, nor tap.
    if (pull.current?.active && pull.current.id !== event.pointerId) {
      swallowClick.current = true;
      return;
    }
    clearTimeout(swallowTimer.current);
    swallowClick.current = false;
    // The menu takes its own taps.
    if (menu && !menu.leaving) {
      return;
    }
    endPress();
    // On a Mac, Ctrl-click is a right click.
    if (event.button !== 0 || event.ctrlKey) {
      return;
    }
    const cell = (event.target as HTMLElement).closest<HTMLElement>(
      `.${styles.cell}`,
    );
    const { pointerId, clientX: x, clientY: y } = event;
    if (cell) {
      press.current = {
        cell,
        timer: window.setTimeout(() => {
          swallowClick.current = true;
          cell.setAttribute("data-held", "");
          if (cell.dataset.app) {
            menuFinger.current = { id: pointerId, x, y, slid: false };
            openMenu(cell);
          }
        }, 500),
      };
    }
    const box = event.currentTarget.getBoundingClientRect();
    const scale = box.height / event.currentTarget.clientHeight || 1;
    pull.current = {
      id: pointerId,
      x,
      y,
      active: false,
      cover: y - box.top < TOP_EDGE * scale,
      base: 1,
      height: box.height || 1,
    };
    tracker.reset();
    tracker.add(y, event.timeStamp);
    // Let go anywhere, even off the phone, where the home screen doesn't
    // hear of it: nothing stays lifted, lit or following the pointer.
    const letGo = (end: PointerEvent) => {
      if (end.pointerId !== pointerId) {
        return;
      }
      window.removeEventListener("pointerup", letGo);
      window.removeEventListener("pointercancel", letGo);
      endPull(end);
      swallowTimer.current = window.setTimeout(() => {
        swallowClick.current = false;
      }, CLICK_LAG);
    };
    window.addEventListener("pointerup", letGo);
    window.addEventListener("pointercancel", letGo);
  };
  const onPointerMove = (event: React.PointerEvent) => {
    // Let go where the page couldn't hear it: there's nothing to follow.
    if (event.buttons === 0) {
      endPull(event);
      return;
    }
    const finger = menuFinger.current;
    if (finger?.id === event.pointerId) {
      if (Math.hypot(event.clientX - finger.x, event.clientY - finger.y) > 10) {
        finger.slid = true;
      }
      if (finger.slid) {
        trackMenu(event.clientX, event.clientY);
      }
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
      start.base = unlock.get();
      return;
    }
    tracker.add(event.clientY, event.timeStamp);
    if (start.cover) {
      unlock.set(clamp(start.base - dy / start.height, 0, 1));
    } else {
      searchPull.set(clamp(dy / 140, 0, 1));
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
      // Capture lost without a pointerup (the window lost focus, say): the
      // pull settles from where it is. An icon's own loss, as the pull takes
      // the finger over from it, comes through here too.
      onLostPointerCapture={(event) => {
        if (event.target === event.currentTarget) {
          endPull(event);
        }
      }}
      // A long press is ours, not the browser's callout, even where the
      // browser only says so once the finger is up (Windows). A right click,
      // or the keyboard's menu key, opens an app's quick actions too; on a
      // bookmark it's a link like any other, with the browser's own menu.
      onContextMenu={(event) => {
        const cell = (event.target as HTMLElement).closest<HTMLElement>(
          `.${styles.cell}`,
        );
        const touch =
          (event.nativeEvent as PointerEvent).pointerType === "touch";
        if (press.current || (touch ? cell || menu : cell?.dataset.app)) {
          event.preventDefault();
        }
        if (cell?.dataset.app && !(press.current || touch)) {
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
              // A swipe down from it is Spotlight's, not a link to drag off.
              draggable={false}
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
          onLeft={() => setMenu(null)}
        />
      ) : null}
    </m.div>
  );
}
