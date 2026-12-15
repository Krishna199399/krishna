"use client";

import type { CSSProperties } from "react";
import { clientLogoSrc, clientLogos, clientsCopy } from "@/lib/clients";
import { Eyebrow, Reveal, SplitText } from "./motion";

type CustomLogo = { src: string; alt: string };

interface ResolvedLogo {
  key: string;
  src: string;
  alt: string;
  title: string;
  className: string;
  style?: CSSProperties;
}

function toResolvedLogos(customLogos?: CustomLogo[] | null): ResolvedLogo[] {
  if (customLogos && customLogos.length > 0) {
    return customLogos.map((l) => ({
      key: l.src,
      src: l.src,
      alt: l.alt,
      title: l.alt,
      className: "cl-tile",
    }));
  }

  return clientLogos.map((logo) => ({
    key: logo.id,
    src: clientLogoSrc(logo),
    alt: logo.alt,
    title: logo.name,
    className: [
      "cl-tile",
      logo.theme === "dark" ? "cl-tile--dark" : "",
      logo.theme === "flush" ? "cl-tile--flush" : "",
    ]
      .filter(Boolean)
      .join(" "),
    style: logo.bg ? ({ "--cl-bg": logo.bg } as CSSProperties) : undefined,
  }));
}

function MarqueeLane({
  items,
  direction,
}: {
  items: ResolvedLogo[];
  direction: "left" | "right";
}) {
  return (
    <div className="cl-lane">
      <div className={`cl-lane-track cl-lane-track--${direction}`}>
        {[0, 1].map((dup) => (
          <div
            className="cl-lane-group"
            key={dup}
            role={dup === 0 ? "list" : undefined}
            aria-hidden={dup === 1}
          >
            {items.map((logo) => (
              <div
                className={logo.className}
                role={dup === 0 ? "listitem" : undefined}
                key={`${dup}-${logo.key}`}
                style={logo.style}
              >
                <img
                  src={logo.src}
                  alt={dup === 0 ? logo.alt : ""}
                  title={logo.title}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ClientLogoGrid({ customLogos }: { customLogos?: CustomLogo[] | null }) {
  const items = toResolvedLogos(customLogos);
  const topLane = items.filter((_, i) => i % 2 === 0);
  const bottomLane = items.filter((_, i) => i % 2 === 1);

  return (
    <div className="cl-marquee" aria-label="Client brands and organizations">
      <MarqueeLane items={topLane} direction="left" />
      {bottomLane.length > 0 && <MarqueeLane items={bottomLane} direction="right" />}
    </div>
  );
}

export default function ClientLogosSection({
  variant = "home",
}: {
  variant?: "home" | "service";
}) {
  if (variant === "service") {
    return (
      <section className="sv-clients">
        <div className="wrap">
          <Reveal className="clients-row">
            <h2 className="mini-h">{clientsCopy.eyebrow}</h2>
            <p>{clientsCopy.text}</p>
          </Reveal>
          <Reveal delay={0.08} className="cl-wrap">
            <ClientLogoGrid />
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section className="cl-section" id="clients">
      <div className="wrap">
        <div className="section-head split cl-head">
          <div>
            <Reveal><Eyebrow>{clientsCopy.eyebrow}</Eyebrow></Reveal>
            <h2>
              <SplitText text={clientsCopy.headingTop} />{" "}
              <SplitText className="serif-accent" text={clientsCopy.headingAccent} delay={0.25} />
            </h2>
          </div>
          <Reveal delay={0.12}>
            <p>{clientsCopy.text}</p>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <ClientLogoGrid />
        </Reveal>
      </div>
    </section>
  );
}
