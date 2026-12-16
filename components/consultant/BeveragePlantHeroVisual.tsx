"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset, type MotifName } from "@/lib/site";
import { ease } from "../motion";
import { Motif } from "../Motifs";

const CHAIN = [
  "Water treatment",
  "Syrup & batching",
  "Preservation",
  "Filling & capping",
  "Labelling & packing",
];

const LINES: {
  id: string;
  title: string;
  sub: string;
  utilities: string;
  icon: MotifName;
  img: string;
  alt: string;
  captionTitle: string;
  captionSub: string;
}[] = [
  {
    id: "hotfill",
    title: "Hot-fill, pasteurisation & PET",
    sub: "Juices, RTDs & functional drinks matched to shift capacity",
    utilities: "Treated water, steam, chilled water, compressed air, CIP & hygienic zoning",
    icon: "bottle",
    img: asset("img/1581092160607-ee22621dd758.jpg"),
    alt: "Stainless steel beverage processing, bottling and manufacturing line",
    captionTitle: "Balanced bottling & thermal lines",
    captionSub: "Bottles or packs per hour matched from treatment through packing",
  },
  {
    id: "aseptic",
    title: "Aseptic cartons, cans & glass",
    sub: "Preservation route chosen first so line & building match",
    utilities: "Site water rights, power load, effluent treatment & sterile filling utilities",
    icon: "carton",
    img: asset("img/1622597467836-f3285f2131b8.jpg"),
    alt: "Retail beverage packaging options evaluated before line procurement",
    captionTitle: "Product, pack format & preservation fit",
    captionSub: "Feasibility, bankable DPR & vendor-neutral specifications before capex",
  },
  {
    id: "utilities",
    title: "Capacity expansion & shared lines",
    sub: "Line rebalancing and utilities added to existing plants",
    utilities: "Vendor comparison, utility sharing, installation supervision & trial runs",
    icon: "factory",
    img: asset("img/1581092160562-40aa08e78837.jpg"),
    alt: "Engineering layout review for beverage production line balancing",
    captionTitle: "Vendor-neutral machinery & execution",
    captionSub: "Built for co-packer graduation, expansion & shared dairy/food sites",
  },
];

export default function BeveragePlantHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % LINES.length), 3800);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = LINES[idx];

  return (
    <div
      className="bpv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="bpv-chain">
        <span className="bpv-chain-label">Matched-Speed Line Chain</span>
        <div className="bpv-nodes" aria-label="Beverage production chain">
          {CHAIN.map((step, i) => (
            <span key={step} className="bpv-node">
              <small>0{i + 1}</small> {step}
            </span>
          ))}
        </div>
      </div>

      <div className="bpv-grid">
        <div className="bpv-deck">
          <div className="bpv-tabs" role="tablist" aria-label="Beverage manufacturing setups">
            {LINES.map((l, i) => {
              const on = i === idx;
              return (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  className={`bpv-tab${on ? " on" : ""}`}
                  onClick={() => setIdx(i)}
                >
                  <span className="bpv-tab-ico">
                    <Motif name={l.icon} size={17} strokeWidth={1.8} />
                  </span>
                  <span>
                    <strong>{l.title}</strong>
                    <small>{l.sub}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bpv-util">
            <small>Utilities &amp; Scope</small>
            <span>{current.utilities}</span>
          </div>
        </div>

        <div className="bpv-photo">
          <AnimatePresence initial={false}>
            <motion.img
              key={`${current.id}-${current.img}`}
              className="fill-img"
              src={current.img}
              alt={current.alt}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease }}
            />
          </AnimatePresence>
          <div className="bpv-photo-bar">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.3, ease }}
              >
                <strong>{current.captionTitle}</strong>
                <small>{current.captionSub}</small>
              </motion.div>
            </AnimatePresence>
            <span className="phv-cap-n">0{idx + 1}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
