---
name: new-blog-post
description: Scaffold a new blog post — creates the directory structure, page.mdx, registers the metadata in lib/state/blog.ts, and creates the public assets folder
disable-model-invocation: true
---

Scaffold a new blog post for this personal website. If the slug and title are not provided as arguments, ask for them.

## Step 1 — Register metadata in `lib/state/blog.ts`

Add a new named constant export near the top of the BLOG_POSTS list. Follow the exact pattern of existing entries:

```ts
export const MY_POST_CONSTANT: BlogPost = {
  title: "The Post Title",
  date: "Mon DD, YYYY",
  slug: "the-post-slug",
  description: "One line that says what the title leaves out.",
};
```

Then add `MY_POST_CONSTANT` to the `BLOG_POSTS` array. The array already sorts by date, so position doesn't matter.

> Naming convention: constant name is the slug in SCREAMING_SNAKE_CASE (hyphens → underscores, all caps).

## Step 2 — Create `app/blog/[slug]/page.mdx`

All posts use a single `page.mdx` file — there is no separate `page.tsx`. Use this exact template (replace placeholders):

```mdx
import { postMetadata } from "../../../lib/blog-metadata";
import { MY_POST_CONSTANT } from "../../../lib/state/blog";
import { CodeBlock } from "../../../components/code-block";
import MdxLayout from "../../../components/mdx-layout";

export const metadata = postMetadata(MY_POST_CONSTANT);

export const dynamic = "force-static";

# The Post Title

{/* Write your content here */}

export default function Page({ children }) {
  return (
    <MdxLayout post={MY_POST_CONSTANT}>
      {children}
    </MdxLayout>
  );
}
```

**Important conventions:**

- Use **relative imports** (`../../../`) — not `@/` aliases. The MDX compiler does not resolve `@/` path aliases.
- Use `{/* */}` for comments — HTML `<!-- -->` comments are **invalid in MDX** and cause a build error (`Unexpected character !`).
- `postMetadata` writes the title, description, canonical link and share card. The description follows the `writing-voice` skill and must not repeat the title.
- Use `<CodeBlock language="ts">` (or appropriate language) for ALL code samples — never markdown triple-backtick fences.
- Images reference `/[slug]/filename.ext` (served from `public/[slug]/`).

## Step 3 — Create public assets folder

Create the directory `public/[slug]/` so assets can be added later.

## Step 4 — Report

List the files created/modified:

- `lib/state/blog.ts` (modified — added export + BLOG_POSTS entry)
- `app/blog/[slug]/page.mdx` (created)
- `public/[slug]/` (created)

Remind that the post will appear on the homepage automatically via the sorted BLOG_POSTS array.
