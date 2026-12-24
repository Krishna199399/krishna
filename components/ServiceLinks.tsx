"use client";

import type { ReactNode } from "react";
import { consultants, pageHref, services, type ConsultantKey, type Rich, type ServiceKey } from "@/lib/site";

/** Ask the enquiry form to preselect a service (used where a service page isn't live yet). */
export const askAbout = (key: ServiceKey) =>
  window.dispatchEvent(new CustomEvent("c2ex:service", { detail: services[key].name }));

export function ServiceLink({ to, children, className }: { to: ServiceKey; children: ReactNode; className?: string }) {
  const s = services[to];
  return s.live
    ? <a className={className} href={pageHref(s.path)}>{children}</a>
    : <a className={className} href="#contact" onClick={() => askAbout(to)}>{children}</a>;
}

export function ConsultantLink({ to, children, className }: { to: ConsultantKey; children: ReactNode; className?: string }) {
  const c = consultants[to];
  const fallback = c.path.split("/").length > 2 ? "#contact" : pageHref(consultants.food.path, "#segments");
  return (
    <a className={className} href={c.live ? pageHref(c.path) : fallback}>
      {children}
    </a>
  );
}

export function RichText({ parts }: { parts: Rich }) {
  return (
    <>
      {parts.map((p, i) => {
        if (typeof p === "string") return p;
        if ("href" in p) {
          const ext = p.href.startsWith("http");
          return (
            <a key={i} href={p.href} className="in-link" {...(ext ? { target: "_blank", rel: "noopener" } : {})}>
              {p.text}
            </a>
          );
        }
        if ("path" in p) {
          return (
            <a key={i} href={pageHref(p.path)} className="in-link">
              {p.text}
            </a>
          );
        }
        if ("consultant" in p) {
          return (
            <ConsultantLink key={i} to={p.consultant} className="in-link">
              {p.text}
            </ConsultantLink>
          );
        }
        return (
          <ServiceLink key={i} to={p.to} className="in-link">
            {p.text}
          </ServiceLink>
        );
      })}
    </>
  );
}
