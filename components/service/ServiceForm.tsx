"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contact, serviceGroups, services, type ServiceKey } from "@/lib/site";
import { DrawMotif } from "../Motifs";
import { Arrow, Eyebrow, Reveal, SplitText } from "../motion";

const UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function Field({ name, label, type = "text", required, autoComplete }: { name: string; label: string; type?: string; required?: boolean; autoComplete?: string }) {
  return (
    <label className="field">
      <input name={name} type={type} placeholder=" " required={required} autoComplete={autoComplete} />
      <span>{label}{required && " *"}</span>
    </label>
  );
}

function Select({ name, label, options, value, onChange, required }: {
  name: string; label: string; options: string[]; value?: string; onChange?: (v: string) => void; required?: boolean;
}) {
  return (
    <label className="field">
      <select
        name={name}
        required={required}
        {...(onChange ? { value, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => onChange(e.target.value) } : { defaultValue: "" })}
      >
        <option value="" disabled>Select one</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <span className="fixed">{label}{required && " *"}</span>
    </label>
  );
}

export type FormCopy = {
  eyebrow: string; title: [string, string]; text: string; button: string; replyNote: string;
  stages?: string[]; investment: string[]; timeline: string[]; noteLabel: string;
};
/** The one "what is this about" dropdown: a service on service pages, an industry segment on consultant pages. */
export type FormChoice = { name: string; label: string; options: string[]; initial: string };

const defaultCopy: FormCopy = {
  eyebrow: "Start with an honest view",
  title: ["Discuss Your", "Business Idea"],
  text: "Tell us your budget, location and what you want to build. Our team will call within one working day with an honest view of where to start.",
  button: "Discuss Your Business Idea",
  replyNote: "Our team replies within one working day.",
  stages: ["Just exploring ideas", "Have a budget, no fixed idea", "Have an idea to validate", "Need feasibility / DPR", "Ready to set up a plant", "Existing business, new line"],
  investment: ["Under ₹25 lakh", "₹25 lakh–₹1 crore", "₹1–5 crore", "Above ₹5 crore", "Not sure yet"],
  timeline: ["Within 3 months", "3–6 months", "6–12 months", "More than a year", "Not decided"],
  noteLabel: "A short note about your idea",
};

/** Qualified enquiry form. Not connected to a backend yet: submit only confirms on the page.
    Other sections can preselect the dropdown with a "c2ex:service" event whose detail is one of its options. */
export default function ServiceForm({
  service,
  copy = defaultCopy,
  choice,
  showCategory = true,
  hideChoice = false,
  categoryLabel = "Product / category",
  companyLabel = "Company (optional)",
  companySelect,
  locationLabel = "State / country",
  investmentLabel = "Planned investment",
  timelineLabel = "When do you want to start?",
  hideLocation = false,
  hideStage = false,
  hideTimeline = false,
  extraField,
  extraFields,
  extraSelect,
}: {
  service?: ServiceKey;
  copy?: FormCopy;
  choice?: FormChoice;
  showCategory?: boolean;
  hideChoice?: boolean;
  categoryLabel?: string;
  companyLabel?: string;
  companySelect?: FormChoice;
  locationLabel?: string;
  investmentLabel?: string;
  timelineLabel?: string;
  hideLocation?: boolean;
  hideStage?: boolean;
  hideTimeline?: boolean;
  extraField?: { name: string; label: string };
  extraFields?: { name: string; label: string }[];
  extraSelect?: FormChoice;
}) {
  const pick: FormChoice = choice ?? {
    name: "service", label: "Service",
    options: serviceGroups.flatMap((g) => g.items.map((k) => services[k].name)),
    initial: service ? services[service].name : "",
  };
  const [sent, setSent] = useState(false);
  const [svc, setSvc] = useState<string>(pick.initial);
  const [utm, setUtm] = useState<Record<string, string>>({});

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setUtm(Object.fromEntries(UTM.map((k) => [k, q.get(k) ?? ""])));
    const onAsk = (e: Event) => {
      const v = (e as CustomEvent<string>).detail;
      if (pick.options.includes(v)) setSvc(v);
    };
    window.addEventListener("c2ex:service", onAsk);
    return () => window.removeEventListener("c2ex:service", onAsk);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="contact sv-contact" id="contact">
      <div className="wrap">
        <Reveal className="contact-box">
          <div className="contact-art" aria-hidden>
            <DrawMotif name="wheat" size={140} className="ct2" strokeWidth={1} />
            <DrawMotif name="bottle" size={120} className="ct1" strokeWidth={1} delay={0.3} />
          </div>
          <div className="contact-copy">
            {copy.eyebrow && <Eyebrow>{copy.eyebrow}</Eyebrow>}
            <h2><SplitText text={copy.title[0]} /> <SplitText className="serif-accent" text={copy.title[1]} delay={0.2} /></h2>
            <p>{copy.text}</p>
            <address className="reach">
              <div>
                <small>Call or WhatsApp</small>
                <a href={contact.phoneHref}>{contact.phone}</a>
                <a className="text-link" href={contact.whatsapp} target="_blank" rel="noopener">Message on WhatsApp <Arrow /></a>
              </div>
              <div>
                <small>Email</small>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <div>
                <small>Office</small>
                <span>{contact.address.map((l) => <span key={l} className="addr-line">{l}</span>)}</span>
              </div>
            </address>
          </div>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <div className="field-row">
              <Field name="name" label="Your name" required autoComplete="name" />
              <Field name="mobile" label="Mobile (WhatsApp)" type="tel" required autoComplete="tel" />
            </div>
            <div className="field-row">
              <Field name="email" label="Email" type="email" required autoComplete="email" />
              {companySelect
                ? <Select name={companySelect.name} label={companySelect.label} options={companySelect.options} required />
                : <Field name="company" label={companyLabel} autoComplete="organization" />}
            </div>
            {hideStage ? (
              <>
                {(showCategory || extraField) && (
                  <div className="field-row">
                    {showCategory && <Field name="category" label={categoryLabel} />}
                    {extraField && <Field name={extraField.name} label={extraField.label} />}
                  </div>
                )}
                {hideTimeline ? (
                  <>
                    {extraSelect && <Select name={extraSelect.name} label={extraSelect.label} options={extraSelect.options} />}
                    <div className="field-row">
                      {!hideChoice && <Select name={pick.name} label={pick.label} options={pick.options} value={svc} onChange={setSvc} required />}
                      <Select name="investment" label={investmentLabel} options={copy.investment} required />
                    </div>
                  </>
                ) : (
                  <>
                    {extraSelect && !hideChoice ? (
                      <div className="field-row">
                        <Select name={extraSelect.name} label={extraSelect.label} options={extraSelect.options} />
                        <Select name={pick.name} label={pick.label} options={pick.options} value={svc} onChange={setSvc} required />
                      </div>
                    ) : (
                      <>
                        {extraSelect && <Select name={extraSelect.name} label={extraSelect.label} options={extraSelect.options} />}
                        {!hideChoice && <Select name={pick.name} label={pick.label} options={pick.options} value={svc} onChange={setSvc} required />}
                      </>
                    )}
                    <div className="field-row">
                      <Select name="timeline" label={timelineLabel} options={copy.timeline} />
                      <Select name="investment" label={investmentLabel} options={copy.investment} required />
                    </div>
                  </>
                )}
                {!hideLocation && <Field name="location" label={locationLabel} autoComplete="address-level1" />}
              </>
            ) : (
              <>
                {extraFields && extraFields.length > 0 && (
                  <div className="field-row">
                    {extraFields.map((ef) => <Field key={ef.name} name={ef.name} label={ef.label} />)}
                  </div>
                )}
                {extraField && <Field name={extraField.name} label={extraField.label} />}
                {extraSelect && !hideChoice ? (
                  <div className="field-row">
                    <Select name={extraSelect.name} label={extraSelect.label} options={extraSelect.options} />
                    <Select name={pick.name} label={pick.label} options={pick.options} value={svc} onChange={setSvc} required />
                  </div>
                ) : (
                  <>
                    {extraSelect && <Select name={extraSelect.name} label={extraSelect.label} options={extraSelect.options} />}
                    {!hideChoice && <Select name={pick.name} label={pick.label} options={pick.options} value={svc} onChange={setSvc} required />}
                  </>
                )}
                <div className="field-row">
                  <Select name="stage" label="Project stage" options={copy.stages ?? defaultCopy.stages!} required />
                  {showCategory
                    ? <Field name="category" label={categoryLabel} />
                    : <Select name="investment" label={investmentLabel} options={copy.investment} required />}
                </div>
                <div className="field-row">
                  {showCategory && <Select name="investment" label={investmentLabel} options={copy.investment} required />}
                  <Select name="timeline" label={timelineLabel} options={copy.timeline} />
                  {!showCategory && !hideLocation && <Field name="location" label={locationLabel} autoComplete="address-level1" />}
                </div>
                {showCategory && !hideLocation && <Field name="location" label={locationLabel} autoComplete="address-level1" />}
              </>
            )}
            <label className="field">
              <textarea name="note" placeholder=" " rows={3} />
              <span>{copy.noteLabel}</span>
            </label>
            {UTM.map((k) => <input key={k} type="hidden" name={k} value={utm[k] ?? ""} />)}
            <button className="btn btn-dark submit" type="submit">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span key={String(sent)} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.3 }}>
                  {sent ? "Details captured" : copy.button}
                </motion.span>
              </AnimatePresence>
              <Arrow />
            </button>
            <p className="reply-note">{copy.replyNote}</p>
            <p className="form-note" aria-live="polite">
              {sent
                ? "Preview only: nothing was sent. Connect the form to C2Ex’s email or CRM before launch."
                : "Preview form: not yet connected to an inbox or CRM."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
