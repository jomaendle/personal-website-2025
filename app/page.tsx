import type { Metadata } from "next";
import { BlogPosts } from "@/components/blog-posts";
import { Crafts } from "@/components/crafts-section";
import { HomeServices } from "@/components/home-services";
import { ImageStack } from "@/components/image-stack";
import { JobPositions } from "@/components/job-positions";
import { NameHeading } from "@/components/name-heading";
import { PersonStructuredData } from "@/components/structured-data";
import { Footer } from "@/components/ui/footer";
import { H2 } from "@/components/ui/heading";
import { WorkExperience } from "@/components/work-experience";

export const dynamic = "force-static";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="page-container">
      <PersonStructuredData />
      <div
        className="glass-container mx-auto flex max-w-3xl flex-col gap-10 sm:gap-16"
        style={{ viewTransitionName: "main-content" }}
      >
        {/* The masthead carries the nav, so it is the page banner and sits
            outside `<main>`. */}
        <header>
          <NameHeading showJobTitle={true} />
        </header>

        <main id="main-content" tabIndex={-1} className="flex flex-col gap-16">
          <section>
            <H2>About</H2>
            <div className="flex max-w-[60ch] flex-col gap-5 text-[1.05rem] text-foreground/90 leading-relaxed">
              <p>
                I work on how software gets built with AI at E.ON. I like to
                build things for the web and to be somewhere new with a camera.
              </p>
            </div>
            <ImageStack />
          </section>

          <section>
            <H2>Services</H2>
            <HomeServices />
          </section>

          <section>
            <H2>Selected Work</H2>
            <WorkExperience />
          </section>

          <section>
            <H2>Craft</H2>
            <Crafts />
          </section>

          <section>
            <H2>Writing</H2>
            <BlogPosts />
          </section>

          <section>
            <H2>Experience</H2>
            <JobPositions />
          </section>
        </main>

        <Footer />
      </div>
    </div>
  );
}
