import Image from "next/image";
import { cn } from "@/lib/utils";
import img1 from "../../../public/css-carousel/1.webp";
import img2 from "../../../public/css-carousel/2.webp";
import img3 from "../../../public/css-carousel/3.webp";
import img4 from "../../../public/css-carousel/4.webp";
import img5 from "../../../public/css-carousel/5.webp";
import img6 from "../../../public/css-carousel/6.webp";
import style from "./Styles.module.css";

export const CarouselDemo = () => {
  const renderImages = () => {
    const images = [img1, img2, img3, img4, img5, img6];
    const imageAlts = [
      "Scenic landscape with mountains",
      "Forest pathway with autumn colors",
      "Ocean waves on a sandy beach",
      "Urban architecture with modern buildings",
      "Desert landscape with rock formations",
      "Snowy mountain peaks at sunset",
    ];

    return images.map((image, index) => (
      <li key={image.src}>
        <Image
          src={image.src}
          alt={imageAlts[index] || `Carousel image ${index + 1}`}
          width={image.width}
          height={image.height}
        />
      </li>
    ));
  };

  return (
    <div className="flex flex-col gap-12">
      <link
        rel="stylesheet"
        href="/css-carousel/pseudo-elements.css"
        // biome-ignore lint/suspicious/noUnknownAttribute: `precedence` is React 19's stylesheet hoisting attribute
        precedence="default"
      />
      <section className={style.container}>
        <ul className={cn(style.scroller, "cc-scroller")}>{renderImages()}</ul>
      </section>

      <section className={style.verticalContainer}>
        <ul className={cn(style.verticalScroller, "cc-vscroller")}>
          {renderImages()}
        </ul>
      </section>

      <section className={style.container}>
        {/* A <p>, not a heading: the article's outline goes h1 → h2, and an h4
            inside the demo skipped a level. It is a caption on the demo box. */}
        <p className="px-4 font-medium">With Default Buttons</p>
        <p className="px-4 text-sm">
          This demo uses Anchor positioning to layout the scroll buttons.
        </p>
        <ul className={cn(style.scroller, "cc-scroller cc-buttons")}>
          {renderImages()}
        </ul>
      </section>
    </div>
  );
};
