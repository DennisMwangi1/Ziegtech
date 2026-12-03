import { useEffect, useRef, useState } from "react";
import { useProjects, type ProjectItem } from "@/lib/collections";
import { Seo } from "@/components/Seo";
import {
  Container,
  CtaBand,
  PageHero,
  SectionHead,
} from "@/components/sections/shared";
import { Stagger, StaggerItem } from "@/components/motion";

const STATIC_QUERY = "(max-width: 767px), (prefers-reduced-motion: reduce)";

/**
 * Scroll-driven strip: the section pins while you scroll and the cards slide across.
 * On phones and with reduced motion it becomes a swipeable row.
 */
function ProjectsScroll({ projects }: { projects: ProjectItem[] }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [isStatic, setStatic] = useState(
    () => window.matchMedia(STATIC_QUERY).matches,
  );

  useEffect(() => {
    const mq = window.matchMedia(STATIC_QUERY);
    const onChange = () => setStatic(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const s = section.current;
    const t = track.current;
    if (!s || !t) return;
    if (isStatic) {
      s.style.height = "";
      t.style.transform = "";
      return;
    }
    const cards = Array.from(t.children) as HTMLElement[];
    let distance = 0;
    let frame = 0;

    const update = () => {
      frame = 0;
      const prog = distance
        ? Math.min(1, Math.max(0, -s.getBoundingClientRect().top / distance))
        : 0;
      t.style.transform = `translate3d(${-prog * distance}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${prog})`;
      const mid = window.innerWidth / 2;
      for (const c of cards) {
        const r = c.getBoundingClientRect();
        const d = Math.min(
          1,
          Math.abs(r.left + r.width / 2 - mid) / window.innerWidth,
        );
        c.style.transform = `scale(${(1 - d * 0.12).toFixed(3)})`;
        c.style.opacity = (1 - d * 0.5).toFixed(3);
      }
    };
    const layout = () => {
      t.style.transform = "";
      distance = Math.max(0, t.scrollWidth - window.innerWidth);
      s.style.height = `${window.innerHeight + distance}px`;
      update();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    layout();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", layout);
    window.addEventListener("load", layout);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
      s.style.height = "";
      t.style.transform = "";
      for (const c of cards) {
        c.style.transform = "";
        c.style.opacity = "";
      }
    };
  }, [isStatic, projects]);

  return (
    <section
      ref={section}
      aria-label="Featured projects"
      className="relative mt-16 md:mt-24"
    >
      <div
        className={
          isStatic
            ? "flex flex-col gap-7"
            : "sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden"
        }
      >
        <Container className="text-center">
          <SectionHead
            section="featured"
            eyebrow="Featured projects"
            lead="Installations that keep"
            muted="paying off."
          />
        </Container>
        <div
          ref={track}
          className={
            isStatic
              ? "flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-1 pb-3 [scrollbar-width:none]"
              : "flex w-max gap-7 px-[max(32px,calc((100vw-560px)/2))] will-change-transform"
          }
        >
          {projects.map((p, i) => (
            <figure
              key={p.id}
              className={
                "relative isolate m-0 flex-none origin-center overflow-hidden rounded-[22px] bg-sky text-white " +
                (isStatic
                  ? "h-[340px] w-[85vw] max-w-[560px] snap-center"
                  : "h-[min(440px,52vh)] w-[min(560px,70vw)]")
              }
            >
              <img
                loading="lazy"
                src={p.image}
                sizes="(max-width:768px) 85vw, 560px"
                alt={p.alt}
                className="absolute inset-0 -z-20 size-full object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_45%,rgba(14,30,43,.75))]" />
              <figcaption className="absolute inset-x-6 bottom-[22px]">
                <span className="glass mb-2.5 inline-block rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold tracking-[.08em]">
                  {String(i + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>
                <div className="font-heading text-[26px] font-medium">
                  {p.name}
                </div>
                {p.meta && (
                  <div className="mt-1 text-sm text-sky-pale">{p.meta}</div>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
        {!isStatic && (
          <div
            aria-hidden="true"
            className="mx-auto h-[3px] w-full max-w-[320px] overflow-hidden rounded bg-line"
          >
            <span
              ref={bar}
              className="block h-full origin-left scale-x-0 bg-sky"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export default function ProjectsPage() {
  const projects = useProjects();
  return (
    <>
      <Seo
        title="Projects-Ziegtech Automations"
        description="Solar installations, mounting structures, battery storage and solar water heating projects by Ziegtech Automations."
      />
      <PageHero
        photo="roof-install"
        eyebrow="Our work"
        title="Projects"
        lead="A look at installations our team has built: rooftop solar, mounting structures, battery storage and water heating."
      />
      <ProjectsScroll projects={projects} />
      <section className="pt-20 md:pt-[120px]">
        <Container>
          <SectionHead
            section="gallery"
            eyebrow="Gallery"
            lead="Every job,"
            muted="built right and documented."
          />
          <Stagger gap={0.1} className="mt-10 grid grid-cols-1 gap-[18px] md:grid-cols-[repeat(auto-fit,minmax(320px,1fr))]">
            {projects.map((p) => (
              <StaggerItem
                as="figure"
                key={p.id}
                className="group relative isolate m-0 aspect-[4/3] overflow-hidden rounded-[22px] bg-sky text-white"
              >
                <img
                  loading="lazy"
                  src={p.image}
                  sizes="(max-width:768px) 100vw, 50vw"
                  alt={p.alt}
                  className="absolute inset-0 -z-20 size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent_50%,rgba(14,30,43,.7))]" />
                <figcaption className="absolute inset-x-5 bottom-[18px] flex flex-col gap-0.5">
                  <b className="font-heading text-xl font-medium tracking-[-0.02em]">
                    {p.name}
                  </b>
                  {p.meta && (
                    <span className="text-[13px] text-sky-pale">{p.meta}</span>
                  )}
                </figcaption>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
