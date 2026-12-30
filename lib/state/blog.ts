export interface BlogPost {
  title: string;
  date: string;
  slug: string;
  /** One line for search results and share cards: what the title leaves out. */
  description: string;
}

export const ANIMATIONS: BlogPost = {
  title: "Animating Gradients in CSS",
  date: "Dec 5, 2023",
  slug: "animations",
  description:
    "Why a linear-gradient background jumps instead of animating, and how @property fixes it.",
};

export const RESPONSIVE_UI_COMPONENTS: BlogPost = {
  title: "Making Responsive UI Components with display: contents",
  date: "Sep 15, 2024",
  slug: "responsive-ui-components",
  description:
    "How a card's button can sit beside the title on desktop and below the text on mobile, without duplicate markup.",
};

export const ALIGN_DATES_IN_TABLES: BlogPost = {
  title: "Aligning Dates in Tabular Data",
  date: "Sep 29, 2024",
  slug: "align-dates-in-tables",
  description:
    "Why digits in a date column don't line up, and the one line of CSS that fixes it.",
};

export const ANIMATED_SIGN_UP_BUTTON: BlogPost = {
  slug: "animated-sign-up-button",
  description:
    "Rebuilding a button from Emil Kowalski's animation course with React and Motion.",
  date: "Jan 25, 2025",
  title: "Creating an Animated Sign Up Button",
};

export const FOCUS_ZOOM_MASK_IMAGE: BlogPost = {
  title: "Dynamic Focus Zoom Effect with CSS @property",
  date: "Jan 28, 2025",
  slug: "focus-zoom-at-property",
  description:
    "A spotlight that follows the cursor, built with a radial-gradient mask and custom properties.",
};

export const HTML_POPOVER: BlogPost = {
  title: "HTML Popover reached Baseline Support",
  date: "Feb 12, 2025",
  slug: "html-popover",
  description:
    "How to build a popover in plain HTML, without JavaScript, and animate it in and out.",
};

export const FREELANCE_TOOL: BlogPost = {
  title: "Vibe-coding my own Freelance-Tracking Tool",
  date: "Apr 15, 2025",
  slug: "freelance-tool",
  description:
    "I needed one place for clients, hours and invoices, so I built it with Lovable and Supabase.",
};
export const CSS_CAROUSEL: BlogPost = {
  title: "Native CSS Carousels with ::scroll-button and ::scroll-marker",
  date: "Apr 25, 2025",
  slug: "css-carousel",
  description:
    "How to build a carousel with scroll controls and markers in CSS, without JavaScript.",
};

export const CLAUDE_CODE_ESSENTIALS_FOUNDATIONS: BlogPost = {
  title: "Claude Code Essentials",
  date: "Nov 22, 2025",
  slug: "claude-code-essentials-foundations",
  description:
    "Four practices that made the difference for me after months of daily use.",
};

/** Unpublished. Kept out of `BLOG_POSTS` so it stays off the index, the
 * homepage and the sitemap while the route itself keeps working. */
export const PHOTO_PILE_BUGS: BlogPost = {
  title: "Building a Photo Pile That Feels Right",
  date: "Sep 13, 2026",
  slug: "photo-pile-bugs",
  description:
    "Four decisions behind the pile of photos on my homepage, and why the obvious version of each was wrong.",
};

export const BLOG_POSTS: BlogPost[] = [
  ANIMATIONS,
  RESPONSIVE_UI_COMPONENTS,
  ALIGN_DATES_IN_TABLES,
  ANIMATED_SIGN_UP_BUTTON,
  FOCUS_ZOOM_MASK_IMAGE,
  HTML_POPOVER,
  FREELANCE_TOOL,
  CSS_CAROUSEL,
  CLAUDE_CODE_ESSENTIALS_FOUNDATIONS,
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
