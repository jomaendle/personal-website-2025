/**
 * The two large buttons of the offer pages. In a file of their own, because
 * both the server's page parts and the small browser models use them.
 */
const button =
  "inline-flex min-h-14 items-center rounded-full px-8 font-medium text-lg transition-[opacity,scale] duration-150 ease-out hover:opacity-85 active:scale-[0.97] aria-disabled:opacity-60 aria-disabled:active:scale-100";

/** On the page's own ground, in either theme. */
export const primary = `${button} bg-foreground text-background focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-background`;

/** On a coloured panel, which looks the same in both themes. */
export const onColor = `${button} whitespace-nowrap bg-white text-black focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-4`;
