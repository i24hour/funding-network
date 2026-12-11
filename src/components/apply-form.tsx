"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mark } from "@/components/mark";
import {
  applicationMailto,
  askCopy,
  asks,
  emptyApplication,
  isApplicationInput,
  formatApplication,
  stageCopy,
  stages,
  validateApplication,
  type ApplicationInput,
  type Ask,
  type FieldName,
  type Stage,
  type ValidApplication,
} from "@/lib/application";
import { site } from "@/lib/site";
import { cn } from "cn";

const fieldClass =
  "h-12 rounded-none border-0 border-b border-forest/20 bg-transparent px-0 text-base text-forest shadow-none placeholder:text-forest/40 focus-visible:border-gold focus-visible:ring-0 aria-invalid:border-0 aria-invalid:border-b aria-invalid:border-destructive aria-invalid:ring-0 md:text-base";

const proseClass =
  "min-h-36 rounded-none border border-forest/15 bg-ivory px-4 py-3 text-base text-forest shadow-none placeholder:text-forest/35 focus-visible:border-gold focus-visible:ring-0 md:text-base";

type Phase = "edit" | "review";

const draftKey = "funding-network:application:v1";
type Submission = "idle" | "sending" | "failed" | "sent";

export function ApplyForm() {
  const [draft, setDraft] = useState<ApplicationInput>(emptyApplication);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [phase, setPhase] = useState<Phase>("edit");
  const [ready, setReady] = useState<ValidApplication | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [submission, setSubmission] = useState<Submission>("idle");
  const submissionId = useRef("");

  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(draftKey) ?? "null");
      if (typeof saved?.id === "string" && isApplicationInput(saved.draft)) {
        queueMicrotask(() => {
          if (submissionId.current) return;
          submissionId.current = saved.id;
          setDraft(saved.draft);
        });
      }
    } catch {
      // Private browsing may block tab storage.
    }
  }, []);
  const errorRef = useRef<HTMLDivElement>(null);
  const reviewRef = useRef<HTMLHeadingElement>(null);
  const formId = useId();

  const received = submission === "sent";
  useEffect(() => {
    if (phase !== "review") return;
    reviewRef.current?.focus();
    reviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [phase, received]);

  function update<K extends FieldName>(key: K, value: ApplicationInput[K]) {
    const next = { ...draft, [key]: value };
    setDraft(next);
    submissionId.current = crypto.randomUUID();
    try {
      sessionStorage.setItem(draftKey, JSON.stringify({ id: submissionId.current, draft: next }));
    } catch {
      // Keep the in-memory draft usable even without storage.
    }
    if (Object.keys(errors).length > 0) {
      const result = validateApplication(next);
      setErrors(result.ok ? {} : result.errors);
    }
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateApplication(draft);
    if (!result.ok) {
      setErrors(result.errors);
      const order: FieldName[] = [
        "name",
        "email",
        "company",
        "based",
        "website",
        "stage",
        "building",
        "done",
        "ask",
      ];
      const first = order.find((field) => result.errors[field]);
      if (first) {
        document.getElementById(`${formId}-${first}`)?.focus();
      } else {
        errorRef.current?.focus();
      }
      return;
    }
    setErrors({});
    setReady(result.value);
    setCopyState("idle");
    setSubmission("idle");
    setPhase("review");
  }

  async function copyLetter() {
    if (!ready) return;
    try {
      await navigator.clipboard.writeText(formatApplication(ready));
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  }

  async function sendLetter() {
    if (!ready || submission === "sending" || submission === "sent") return;
    setSubmission("sending");
    try {
      const id = submissionId.current;
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, application: ready }),
        signal: AbortSignal.timeout(20000),
      });
      if (!response.ok || (await response.json()).id !== id) {
        throw new Error("Missing receipt");
      }
    } catch {
      setSubmission("failed");
      return;
    }
    setSubmission("sent");
    try {
      sessionStorage.removeItem(draftKey);
    } catch {
      // The database has already confirmed the submission.
    }
  }

  if (submission === "sent") {
    return (
      <div role="status">
        <h1 ref={reviewRef} tabIndex={-1} className="display scroll-mt-28 text-5xl text-forest">
          Application received.
        </h1>
        <p className="mt-5">Thank you. We saved your application and will reply by email.</p>
      </div>
    );
  }

  if (phase === "review" && ready) {
    return (
      <Review
        headingRef={reviewRef}
        application={ready}
        copyState={copyState}
        submission={submission}
        onEdit={() => {
          setPhase("edit");
          setSubmission("idle");
        }}
        onCopy={copyLetter}
        onSend={sendLetter}
      />
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <form onSubmit={onSubmit} noValidate className="grid max-w-2xl gap-10">
      <div>
        <Step phase="edit" />
        <h1 className="display mt-6 text-[clamp(3rem,6vw,4.6rem)] text-forest">
          Apply for funding.
        </h1>
        <p className="mt-5 max-w-lg text-base leading-7 text-forest/75">
          Your website is optional. This tab keeps a draft when browser storage is available.
          We receive your details only when you submit.
        </p>
      </div>

      {hasErrors ? (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="scroll-mt-28 border-l-2 border-destructive px-4 py-3 text-sm text-destructive outline-none"
        >
          Please complete the required fields below before reviewing your
          application.
        </div>
      ) : null}

      <div className="grid gap-8 sm:grid-cols-2">
        <TextField
          id={`${formId}-name`}
          label="Name"
          value={draft.name}
          error={errors.name}
          autoComplete="name"
          placeholder="Your name"
          onChange={(value) => update("name", value)}
        />
        <TextField
          id={`${formId}-email`}
          label="Email"
          type="email"
          value={draft.email}
          error={errors.email}
          autoComplete="email"
          placeholder="you@company.com"
          onChange={(value) => update("email", value)}
        />
        <TextField
          id={`${formId}-company`}
          label="Company"
          value={draft.company}
          error={errors.company}
          autoComplete="organization"
          placeholder="Company name"
          onChange={(value) => update("company", value)}
        />
        <TextField
          id={`${formId}-based`}
          label="Location"
          value={draft.based}
          error={errors.based}
          autoComplete="address-level2"
          placeholder="City, country"
          onChange={(value) => update("based", value)}
        />
      </div>

      <TextField
        id={`${formId}-website`}
        label="Website"
        hint="Optional"
        type="url"
        value={draft.website}
        error={errors.website}
        autoComplete="url"
        placeholder="https://yoursite.com"
        onChange={(value) => update("website", value)}
      />

      <ChoiceField
        id={`${formId}-stage`}
        legend="Stage"
        name={`${formId}-stage`}
        value={draft.stage}
        error={errors.stage}
        options={stages.map((stage) => ({
          value: stage,
          title: stageCopy[stage].title,
          detail: stageCopy[stage].detail,
        }))}
        onChange={(value) => update("stage", value)}
      />

      <ProseField
        id={`${formId}-building`}
        label="What you are building"
        value={draft.building}
        error={errors.building}
        placeholder="What is your product, who is it for, and what problem does it solve?"
        onChange={(value) => update("building", value)}
      />

      <ProseField
        id={`${formId}-done`}
        label="Traction & progress"
        value={draft.done}
        error={errors.done}
        placeholder="Share your customers, revenue, prototype, or the biggest milestone you have shipped so far."
        onChange={(value) => update("done", value)}
      />

      <ChoiceField
        id={`${formId}-ask`}
        legend="How we can help"
        name={`${formId}-ask`}
        value={draft.ask}
        error={errors.ask}
        options={asks.map((ask) => ({
          value: ask,
          title: askCopy[ask].title,
          detail: askCopy[ask].detail,
        }))}
        onChange={(value) => update("ask", value)}
      />

      <div>
        <Button
          type="submit"
          className="h-12 w-full rounded-none bg-forest px-8 text-[0.78rem] font-medium tracking-[0.16em] text-cream uppercase hover:bg-forest-lift sm:w-auto"
        >
          Review application
        </Button>
      </div>
    </form>
  );
}

function Step({ phase }: { phase: Phase }) {
  return (
    <p className="text-[0.72rem] font-medium tracking-[0.18em] uppercase">
      <span className={phase === "edit" ? "text-forest" : "text-forest/40"}>
        01 Write
      </span>
      <span className="mx-3 text-gold" aria-hidden="true">
        /
      </span>
      <span className={phase === "review" ? "text-forest" : "text-forest/40"}>
        02 Review
      </span>
    </p>
  );
}

function TextField({
  id,
  label,
  hint,
  type = "text",
  value,
  error,
  autoComplete,
  placeholder,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  type?: string;
  value: string;
  error?: string;
  autoComplete?: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="grid gap-2.5">
      <div className="flex items-baseline justify-between gap-4">
        <Label
          htmlFor={id}
          className="text-[0.72rem] font-medium tracking-[0.16em] text-forest uppercase"
        >
          {label}
        </Label>
        {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
      </div>
      <Input
        id={id}
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(fieldClass, error && "border-destructive")}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ProseField({
  id,
  label,
  value,
  error,
  placeholder,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  error?: string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  const errorId = `${id}-error`;
  return (
    <div className="grid gap-2.5">
      <Label
        htmlFor={id}
        className="text-[0.72rem] font-medium tracking-[0.16em] text-forest uppercase"
      >
        {label}
      </Label>
      <Textarea
        id={id}
        value={value}
        placeholder={placeholder}
        maxLength={700}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={cn(proseClass, error && "border-destructive")}
        onChange={(event) => onChange(event.target.value)}
      />
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function ChoiceField<T extends Stage | Ask>({
  id,
  legend,
  name,
  value,
  error,
  options,
  onChange,
}: {
  id: string;
  legend: string;
  name: string;
  value: T | "";
  error?: string;
  options: { value: T; title: string; detail: string }[];
  onChange: (value: T) => void;
}) {
  const errorId = `${id}-error`;
  return (
    <fieldset
      id={id}
      tabIndex={-1}
      aria-describedby={error ? errorId : undefined}
      className="grid scroll-mt-28 gap-3 outline-none"
    >
      <legend className="text-[0.72rem] font-medium tracking-[0.16em] text-forest uppercase">
        {legend}
      </legend>
      <div className="grid gap-3 sm:grid-cols-3">
        {options.map((option) => {
          const selected = value === option.value;
          return (
            <label
              key={option.value}
              className={cn(
                "flex cursor-pointer flex-col gap-1 border px-4 py-4 transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold",
                selected
                  ? "border-forest bg-forest text-cream"
                  : "border-forest/15 bg-transparent text-forest hover:border-forest/40",
              )}
            >
              <input
                type="radio"
                className="sr-only"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
              />
              <span className="text-sm font-medium">{option.title}</span>
              <span className={cn("text-sm leading-5", selected ? "text-cream/75" : "text-forest/65")}>
                {option.detail}
              </span>
            </label>
          );
        })}
      </div>
      {error ? (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

function Review({
  headingRef,
  application,
  copyState,
  submission,
  onEdit,
  onCopy,
  onSend,
}: {
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  application: ValidApplication;
  copyState: "idle" | "copied" | "failed";
  submission: Submission;
  onEdit: () => void;
  onCopy: () => void;
  onSend: () => void;
}) {
  const letter = formatApplication(application);

  return (
    <div className="max-w-2xl">
      <Step phase="review" />
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="display mt-6 scroll-mt-28 text-[clamp(3rem,6vw,4.6rem)] text-forest outline-none"
      >
        Review your application.
      </h1>
      <p className="mt-5 max-w-lg text-base leading-7 text-forest/75">
        Check your details below. When you submit, Funding Network will store your answers for review.
      </p>

      <article className="letter mt-10 border border-forest/15 bg-ivory">
        <header className="letter-head flex items-center justify-between gap-4 bg-forest px-6 py-5 text-cream sm:px-8">
          <div className="flex items-center gap-3">
            <Mark className="size-5 text-gold" />
            <span className="text-[0.7rem] tracking-[0.18em] uppercase">
              {site.name}
            </span>
          </div>
          <span className="text-[0.7rem] tracking-[0.16em] text-gold uppercase">
            Application
          </span>
        </header>
        <div className="px-6 py-8 sm:px-8">
          <h2 className="font-serif text-4xl tracking-[-0.03em] text-forest">
            {application.company}
          </h2>
          <p className="mt-3 text-sm text-forest/75">
            {application.name} · {application.based}
          </p>
          <hr className="rule mt-6" />
          <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-[0.68rem] tracking-[0.16em] text-bronze uppercase">
                Email
              </dt>
              <dd className="mt-1">{application.email}</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] tracking-[0.16em] text-bronze uppercase">
                Stage
              </dt>
              <dd className="mt-1">{stageCopy[application.stage].title}</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] tracking-[0.16em] text-bronze uppercase">
                How we can help
              </dt>
              <dd className="mt-1">{askCopy[application.ask].title}</dd>
            </div>
            {application.website ? (
              <div>
                <dt className="text-[0.68rem] tracking-[0.16em] text-bronze uppercase">
                  Website
                </dt>
                <dd className="mt-1 break-all">{application.website}</dd>
              </div>
            ) : null}
          </dl>
          <h3 className="mt-10 text-[0.68rem] tracking-[0.16em] text-bronze uppercase">
            What I am building
          </h3>
          <p className="mt-3 text-base leading-7 whitespace-pre-wrap text-forest">
            {application.building}
          </p>
          <h3 className="mt-8 text-[0.68rem] tracking-[0.16em] text-bronze uppercase">
            Traction &amp; progress
          </h3>
          <p className="mt-3 text-base leading-7 whitespace-pre-wrap text-forest">
            {application.done}
          </p>
          <hr className="rule mt-10" />
          <p className="mt-6 text-[0.72rem] tracking-[0.16em] text-bronze uppercase">
            In partnership with {site.partner}
          </p>
          <p className="mt-2 text-[0.72rem] tracking-[0.16em] text-forest/45 uppercase">
            {site.domain}
          </p>
        </div>
      </article>

      <div className="no-print mt-8 flex flex-col gap-3 sm:flex-row">
        <Button
          type="button"
          onClick={onSend}
          disabled={submission === "sending"}
          className="h-12 rounded-none bg-forest px-8 text-[0.78rem] font-medium tracking-[0.16em] text-cream uppercase hover:bg-forest-lift"
        >
          {submission === "sending" ? "Submitting…" : submission === "failed" ? "Retry submission" : "Submit application"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCopy}
          className="h-12 rounded-none border-forest/25 bg-transparent px-8 text-[0.78rem] font-medium tracking-[0.16em] text-forest uppercase hover:bg-forest hover:text-cream"
        >
          {copyState === "copied" ? "Copied" : "Copy letter"}
        </Button>
        <Button
          type="button"
          variant="ghost"
          onClick={onEdit}
          disabled={submission === "sending"}
          className="h-12 rounded-none px-8 text-[0.78rem] font-medium tracking-[0.16em] text-forest uppercase hover:bg-forest/5"
        >
          Edit
        </Button>
      </div>

      {submission === "failed" ? (
        <p className="mt-5 text-sm leading-6 text-destructive" role="alert">
          We couldn’t confirm receipt. Your answers are still here. Retry or{" "}
          <a className="underline" href={applicationMailto(application)}>
            email your application to {site.email}
          </a>.
        </p>
      ) : null}
      {copyState === "failed" ? (
        <div className="mt-5">
          <p className="text-sm text-destructive">
            Could not copy automatically. Please select and copy the text below.
          </p>
          <textarea
            readOnly
            value={letter}
            className="mt-3 min-h-48 w-full border border-forest/20 bg-ivory p-4 text-sm text-forest"
            aria-label="Application letter"
          />
        </div>
      ) : null}
    </div>
  );
}
