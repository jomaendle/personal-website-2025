import { CraftsContainer } from "@/components/crafts/CraftsContainer";
import { CRAFTS } from "@/lib/state/crafts";

/**
 * The homepage Craft section: the featured craft at full size. There is no
 * crafts index; with one craft, the homepage is where it lives.
 */
export function Crafts() {
  const [featured] = CRAFTS;
  if (!featured) return null;
  const Featured = featured.component;

  return (
    <CraftsContainer
      title={featured.title}
      blurb={featured.blurb}
      credit={featured.credit}
      className={featured.height}
    >
      <Featured />
    </CraftsContainer>
  );
}
