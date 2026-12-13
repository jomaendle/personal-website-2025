import type { ComponentType } from "react";
import { ContactSheet } from "@/components/crafts/ContactSheet";
import { Tonearm } from "@/components/crafts/Tonearm";

/** An interactive craft. The first one is featured on the homepage. */
export interface Craft {
  slug: string;
  title: string;
  year: number;
  /** One or two sentences. What it is, and what it does when you touch it. */
  blurb: string;
  /** Where the idea came from, when it came from somewhere. */
  credit?: string;
  /** Tailwind height for the card, when the default 15rem is too short. */
  height?: string;
  component: ComponentType;
}

export const CRAFTS: Craft[] = [
  {
    slug: "tonearm",
    title: "Tonearm",
    year: 2026,
    blurb:
      "Drag the arm across the record to scrub. The arm is the playhead, the way it is on a real deck, so there is no scrubber to find. It plays my band.",
    credit:
      "Songs from Car Kids, whose full catalogue is at radio.jomaendle.com.",
    height: "min-h-[24rem]",
    component: Tonearm,
  },
  {
    slug: "contact-sheet",
    title: "Loupe",
    year: 2026,
    blurb:
      "Drag the glass over the sheet. The rim pulls in what sits just outside it, the way real glass does, so the frames bow as they pass under the edge.",
    height: "min-h-[26rem]",
    component: ContactSheet,
  },
];
