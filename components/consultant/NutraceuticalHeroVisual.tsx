"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { asset } from "@/lib/site";
import { ease } from "../motion";

const FORMATS = [
  {
    id: "powder",
    label: "Powder",
    img: asset("img/1579722821273-0f6c7d44362f.jpg"),
    alt: "Protein powders and botanical nutraceutical ingredients",
    headline: "Protein blends & functional powders",
    sub: "Taste masking, solubility, carrier balance & blending lines",
    notes: [
      "Balance active ingredients, flavour & taste masking",
      "Permitted active levels under FSSAI nutraceutical rules",
      "Nutritional, heavy-metal, microbiological & active content tests",
      "Blending, particle flow & moisture-barrier packaging",
    ],
  },
  {
    id: "capsule",
    label: "Capsule",
    img: asset("img/1532187863486-abf9dbad1b69.jpg"),
    alt: "Nutraceutical laboratory stability and formulation testing",
    headline: "Capsules & solid dose formats",
    sub: "Bioavailability, moisture control & encapsulation GMP specs",
    notes: [
      "Bioavailability, carrier selection & dose per unit",
      "Category classification, permitted herbs & claims checks",
      "Active content, stability & contaminant testing at accredited labs",
      "Encapsulation lines, clean areas & co-packer handover pack",
    ],
  },
  {
    id: "tablet",
    label: "Tablet",
    img: asset("img/1603909223429-69bb7101f420.jpg"),
    alt: "Standardised herbal and botanical extract ingredients",
    headline: "Tablets & granulation blends",
    sub: "Compression binders, excipients & light/moisture protection",
    notes: [
      "Carrier flow, hardness, taste masking & disintegration fit",
      "FSSAI & Ministry of AYUSH rule alignment checked early",
      "Batch stability against moisture, heat & light degradation",
      "Granulation, tableting line specs & GMP layout planning",
    ],
  },
  {
    id: "gummy",
    label: "Gummy",
    img: asset("img/1579722821273-0f6c7d44362f.jpg"),
    alt: "Functional supplement formats and ingredient blends",
    headline: "Functional & vitamin gummies",
    sub: "Active loading limits, texture stability & label accuracy",
    notes: [
      "Match gummy base, dose limits & sensory profile",
      "Early check on permitted additives, actives & label claims",
      "Stability studies verifying active retention across shelf life",
      "Contract manufacturer brief & pilot batch attendance",
    ],
  },
  {
    id: "drink",
    label: "Drink",
    img: asset("img/1544145945-f90425340c7e.jpg"),
    alt: "Functional nutraceutical beverage formulations",
    headline: "Functional & herbal drinks",
    sub: "Sedimentation stability, herbal extract suspension & filling specs",
    notes: [
      "Active ingredient solubility, pH balance & flavour masking",
      "Permitted beverage claims & FSSAI functional format rules",
      "Accelerated & real-time shelf-life testing for label proof",
      "Hot fill, aseptic or filling lines & technology transfer pack",
    ],
  },
];

const GATES = [
  "Formulation & taste balance",
  "FSSAI / AYUSH limit check",
  "Lab assays & shelf-life study",
  "Contract or own-unit GMP",
];

export default function NutraceuticalHeroVisual() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((n) => (n + 1) % FORMATS.length), 3600);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const current = FORMATS[idx];

  return (
    <div
      className="nhv"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="nhv-formats">
        <span className="nhv-kicker">Format · Active · Label · Production</span>
        <div className="nhv-pills" role="tablist" aria-label="Nutraceutical product formats">
          {FORMATS.map((f, i) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`nhv-pill${i === idx ? " on" : ""}`}
              onClick={() => setIdx(i)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="nhv-body">
        <ul className="nhv-gates">
          {GATES.map((g, gi) => (
            <li key={g} className="nhv-gate">
              <span className="nhv-gate-n">0{gi + 1}</span>
              <div>
                <strong>{g}</strong>
                <small>{current.notes[gi]}</small>
              </div>
            </li>
          ))}
        </ul>

        <div className="nhv-photo">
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
          <div className="nhv-photo-bar">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.3, ease }}
              >
                <strong>{current.headline}</strong>
                <small>{current.sub}</small>
              </motion.div>
            </AnimatePresence>
            <span className="phv-cap-n">0{idx + 1}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
