"use client";

import type { ReactNode } from "react";
import { pageHref, services, type Rich, type ServiceKey } from "@/lib/site";

/** Ask the enquiry form to preselect a service (used where a service page isn't live yet). */
export const askAbout = (key: ServiceKey) =>
  window.dispatchEvent(new CustomEvent("c2ex:service", { detail: services[key].name }));

export function ServiceLink({ to, children, className }: { to: ServiceKey; children: ReactNode; className?: string }) {
  const s = services[to];
  return s.live
    ? <a className={className} href={pageHref(s.path)}>{children}</a>
    : <a className={className} href="#contact" onClick={() => askAbout(to)}>{children}</a>;
}

export function RichText({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((p, i) =>
        typeof p === "string" ? (
          p
        ) : "href" in p ? (
          <a key={i} href={p.href} className="in-link">
            {p.text}
          </a>
        ) : (
          <ServiceLink key={i} to={p.to} className="in-link">
            {p.text}
          </ServiceLink>
        )
      )}
    </>
  );
}
